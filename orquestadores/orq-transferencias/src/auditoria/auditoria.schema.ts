import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AuditoriaDocument = HydratedDocument<AuditoriaTransferencia>;

@Schema({ collection: 'auditoria_transferencias', timestamps: true })
export class AuditoriaTransferencia {
  @Prop({ required: true, index: true })
  requestId!: string;

  @Prop({ required: true, enum: ['iniciada', 'enviada_mq', 'exitosa', 'fallida', 'timeout'] })
  estado!: string;

  @Prop({ type: Object })
  payload!: Record<string, unknown>;

  @Prop({ type: Object })
  resultado?: Record<string, unknown>;

  @Prop()
  error?: string;

  @Prop({ type: [String], default: [] })
  pasos!: string[];
}

export const AuditoriaTransferenciaSchema = SchemaFactory.createForClass(AuditoriaTransferencia);
