import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AuditoriaDocument = HydratedDocument<AuditoriaAltaCuenta>;

@Schema({ collection: 'auditoria_alta_cuenta', timestamps: true })
export class AuditoriaAltaCuenta {
  @Prop({ required: true, index: true })
  requestId!: string;

  @Prop({ required: true, index: true })
  clienteId!: string;

  @Prop({ required: true, enum: ['iniciada', 'exitosa', 'fallida', 'compensada'] })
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

export const AuditoriaSchema = SchemaFactory.createForClass(AuditoriaAltaCuenta);
