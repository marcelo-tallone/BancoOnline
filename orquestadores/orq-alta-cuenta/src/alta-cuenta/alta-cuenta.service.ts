import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { ApiClientesClient } from '../clients/api-clientes.client';
import { ApiCuentasClient } from '../clients/api-cuentas.client';
import { AuditoriaService } from '../auditoria/auditoria.service';
import { AltaCuentaDto } from './dto/alta-cuenta.dto';

// Orquestación "Alta de cuenta":
//  1. Validar cliente (api-clientes)
//  2. Validar reglas de negocio de la orquestación
//  3. Crear cuenta (api-cuentas)
//  4. Registrar auditoría (MongoDB)
//  Si algo entre 3 y 4 falla, se intenta compensar borrando la cuenta creada.
@Injectable()
export class AltaCuentaService {
  private readonly logger = new Logger(AltaCuentaService.name);

  constructor(
    private readonly clientes: ApiClientesClient,
    private readonly cuentas: ApiCuentasClient,
    private readonly auditoria: AuditoriaService,
  ) {}

  async ejecutar(dto: AltaCuentaDto) {
    const requestId = randomUUID();
    const pasos: string[] = [];
    await this.auditoria.iniciar(requestId, dto.clienteId, { ...dto });

    // Paso 1 — validar cliente
    const cliente = await this.clientes.getById(dto.clienteId).catch((e) => {
      pasos.push('cliente_no_encontrado');
      throw e;
    });
    pasos.push('cliente_validado');

    if (!cliente.activo) {
      await this.auditoria.marcarFallida(
        requestId,
        'cliente inactivo',
        pasos,
      );
      throw new BadRequestException(
        'El cliente está inactivo: no se pueden crear cuentas',
      );
    }

    // Paso 3 — crear la cuenta
    let cuentaCreada;
    try {
      cuentaCreada = await this.cuentas.crear({
        clienteId: dto.clienteId,
        tipo: dto.tipo,
        moneda: dto.moneda,
        saldoInicial: dto.saldoInicial,
      });
      pasos.push('cuenta_creada');
    } catch (e) {
      pasos.push('cuenta_fallo_al_crear');
      await this.auditoria.marcarFallida(
        requestId,
        e instanceof Error ? e.message : String(e),
        pasos,
      );
      throw e;
    }

    // Paso 4 — cerrar auditoría como exitosa
    try {
      await this.auditoria.marcarExitosa(
        requestId,
        { ...cuentaCreada },
        [...pasos, 'auditoria_ok'],
      );
    } catch (e) {
      // Compensación: si no podemos dejar la auditoría consistente,
      // mejor borramos la cuenta para no dejar estado huérfano.
      this.logger.error(
        `Fallo al escribir auditoría exitosa: ${String(e)}. Compensando.`,
      );
      try {
        await this.cuentas.eliminar(cuentaCreada.id);
        pasos.push('cuenta_compensada');
        await this.auditoria.marcarFallida(
          requestId,
          'auditoría falló y cuenta fue eliminada (compensación)',
          pasos,
          true,
        );
      } catch (compErr) {
        this.logger.error(
          `Compensación falló para cuenta ${cuentaCreada.id}: ${String(compErr)}`,
        );
      }
      throw e;
    }

    return {
      requestId,
      cliente: {
        id: cliente.id,
        nombre: cliente.nombre,
        apellido: cliente.apellido,
      },
      cuenta: cuentaCreada,
    };
  }

  async auditoriaReciente() {
    return this.auditoria.listar(50);
  }
}
