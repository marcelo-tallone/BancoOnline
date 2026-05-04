import {
  BadRequestException,
  Injectable,
  Logger,
  RequestTimeoutException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { ApiCuentasClient } from '../clients/api-cuentas.client';
import { MqService } from '../mq/mq.service';
import { AuditoriaService } from '../auditoria/auditoria.service';
import { TransferenciaDto } from './dto/transferencia.dto';

@Injectable()
export class TransferenciasService {
  private readonly logger = new Logger(TransferenciasService.name);

  private static readonly REQUEST_QUEUE = 'TRANSF.REQUEST';
  private static readonly RESPONSE_QUEUE = 'TRANSF.RESPONSE';
  private static readonly MQ_TIMEOUT_MS = 30000;

  constructor(
    private readonly cuentas: ApiCuentasClient,
    private readonly mqService: MqService,
    private readonly auditoria: AuditoriaService,
  ) {}

  async ejecutar(dto: TransferenciaDto) {
    const requestId = randomUUID();
    const moneda = dto.moneda ?? 'ARS';
    const pasos: string[] = [];

    await this.auditoria.iniciar(requestId, { ...dto });

    // Paso 1 — validar cuenta origen
    const origen = await this.cuentas.getByNumeroCuenta(dto.cuentaOrigen);
    pasos.push('cuenta_origen_validada');

    if (!origen.activo) {
      await this.auditoria.marcarFallida(requestId, 'cuenta origen inactiva', pasos);
      throw new BadRequestException('La cuenta origen está inactiva');
    }

    // Paso 2 — validar cuenta destino
    const destino = await this.cuentas.getByNumeroCuenta(dto.cuentaDestino);
    pasos.push('cuenta_destino_validada');

    if (!destino.activo) {
      await this.auditoria.marcarFallida(requestId, 'cuenta destino inactiva', pasos);
      throw new BadRequestException('La cuenta destino está inactiva');
    }

    // Paso 3 — validar misma moneda
    if (origen.moneda.trim() !== moneda || destino.moneda.trim() !== moneda) {
      await this.auditoria.marcarFallida(requestId, 'moneda incompatible', pasos);
      throw new BadRequestException(
        `Las cuentas deben ser de la misma moneda (${moneda}). Origen: ${origen.moneda.trim()}, Destino: ${destino.moneda.trim()}`,
      );
    }

    // Paso 4 — validar saldo suficiente
    const saldoOrigen = Number(origen.saldo);
    if (saldoOrigen < dto.monto && origen.tipo !== 'cuenta_corriente') {
      await this.auditoria.marcarFallida(requestId, 'saldo insuficiente', pasos);
      throw new BadRequestException(
        `Saldo insuficiente. Disponible: ${saldoOrigen}, Requerido: ${dto.monto}`,
      );
    }
    pasos.push('saldo_validado');

    if (dto.cuentaOrigen === dto.cuentaDestino) {
      await this.auditoria.marcarFallida(requestId, 'misma cuenta origen y destino', pasos);
      throw new BadRequestException('La cuenta origen y destino no pueden ser la misma');
    }

    // Paso 5 — enviar mensaje a MQ para que ACE procese
    const mqPayload = {
      requestId,
      cuentaOrigenId: origen.id,
      cuentaDestinoId: destino.id,
      cuentaOrigen: dto.cuentaOrigen,
      cuentaDestino: dto.cuentaDestino,
      monto: dto.monto,
      moneda,
      descripcion: dto.descripcion ?? 'Transferencia entre cuentas',
      timestamp: new Date().toISOString(),
    };

    await this.mqService.putMessage(TransferenciasService.REQUEST_QUEUE, {
      correlationId: requestId,
      payload: mqPayload,
    });
    pasos.push('mensaje_enviado_mq');
    await this.auditoria.marcarEnviadaMq(requestId, pasos);

    // Paso 6 — esperar respuesta de ACE
    let respuesta: Record<string, unknown>;
    try {
      respuesta = await this.mqService.getMessage(
        TransferenciasService.RESPONSE_QUEUE,
        requestId,
        TransferenciasService.MQ_TIMEOUT_MS,
      );
      pasos.push('respuesta_recibida_mq');
    } catch (e) {
      pasos.push('timeout_mq');
      await this.auditoria.marcarTimeout(requestId, pasos);
      throw new RequestTimeoutException(
        'ACE 12 no respondió en el tiempo esperado. La transferencia puede haberse procesado — verificar.',
      );
    }

    // Paso 7 — evaluar respuesta de ACE
    if (respuesta.status === 'OK') {
      pasos.push('transferencia_exitosa');
      await this.cuentas.invalidarCache(dto.cuentaOrigen, dto.cuentaDestino);
      await this.auditoria.marcarExitosa(requestId, respuesta, pasos);

      return {
        requestId,
        status: 'OK',
        cuentaOrigen: dto.cuentaOrigen,
        cuentaDestino: dto.cuentaDestino,
        monto: dto.monto,
        moneda,
        descripcion: dto.descripcion,
        aceResponse: respuesta,
      };
    } else {
      pasos.push('transferencia_rechazada_ace');
      await this.auditoria.marcarFallida(
        requestId,
        (respuesta.error as string) ?? 'Error desconocido de ACE',
        pasos,
      );
      throw new BadRequestException(
        (respuesta.error as string) ?? 'ACE rechazó la transferencia',
      );
    }
  }

  async auditoriaReciente() {
    return this.auditoria.listar(50);
  }
}
