import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuditoriaAltaCuenta, AuditoriaDocument } from './auditoria.schema';

@Injectable()
export class AuditoriaService {
  private readonly logger = new Logger(AuditoriaService.name);

  constructor(
    @InjectModel(AuditoriaAltaCuenta.name)
    private readonly model: Model<AuditoriaDocument>,
  ) {}

  async iniciar(
    requestId: string,
    clienteId: string,
    payload: Record<string, unknown>,
  ) {
    return this.model.create({
      requestId,
      clienteId,
      estado: 'iniciada',
      payload,
      pasos: ['alta_iniciada'],
    });
  }

  async marcarExitosa(
    requestId: string,
    resultado: Record<string, unknown>,
    pasos: string[],
  ) {
    await this.model.updateOne(
      { requestId },
      { estado: 'exitosa', resultado, pasos },
    );
  }

  async marcarFallida(
    requestId: string,
    error: string,
    pasos: string[],
    compensada = false,
  ) {
    await this.model.updateOne(
      { requestId },
      {
        estado: compensada ? 'compensada' : 'fallida',
        error,
        pasos,
      },
    );
  }

  async listar(limit = 50) {
    return this.model.find().sort({ createdAt: -1 }).limit(limit).lean();
  }
}
