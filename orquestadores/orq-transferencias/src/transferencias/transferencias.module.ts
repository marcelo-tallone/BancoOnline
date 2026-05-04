import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TransferenciasController } from './transferencias.controller';
import { TransferenciasService } from './transferencias.service';
import { AuditoriaService } from '../auditoria/auditoria.service';
import {
  AuditoriaTransferencia,
  AuditoriaTransferenciaSchema,
} from '../auditoria/auditoria.schema';
import { ApiCuentasClient } from '../clients/api-cuentas.client';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: AuditoriaTransferencia.name, schema: AuditoriaTransferenciaSchema },
    ]),
  ],
  controllers: [TransferenciasController],
  providers: [TransferenciasService, AuditoriaService, ApiCuentasClient],
})
export class TransferenciasModule {}
