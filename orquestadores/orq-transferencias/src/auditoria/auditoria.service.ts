import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuditoriaTransferencia, AuditoriaDocument } from './auditoria.schema';

@Injectable()
export class AuditoriaService {
  private readonly logger = new Logger(AuditoriaService.name);

  constructor(
    @InjectModel(AuditoriaTransferencia.name)
    private readonly model: Model<AuditoriaDocument>,
  ) {}

  async iniciar(requestId: string, payload: Record<string, unknown>) {
    return this.model.create({
      requestId,
      estado: 'iniciada',
      payload,
      pasos: ['transferencia_iniciada'],
    });
  }

  async marcarEnviadaMq(requestId: string, pasos: string[]) {
    await this.model.updateOne(
      { requestId },
      { estado: 'enviada_mq', pasos },
    );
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

  async marcarFallida(requestId: string, error: string, pasos: string[]) {
    await this.model.updateOne(
      { requestId },
      { estado: 'fallida', error, pasos },
    );
  }

  async marcarTimeout(requestId: string, pasos: string[]) {
    await this.model.updateOne(
      { requestId },
      { estado: 'timeout', error: 'ACE no respondió en el tiempo esperado', pasos },
    );
  }

  async listar(limit = 50) {
    return this.model.find().sort({ createdAt: -1 }).limit(limit).lean();
  }
}
