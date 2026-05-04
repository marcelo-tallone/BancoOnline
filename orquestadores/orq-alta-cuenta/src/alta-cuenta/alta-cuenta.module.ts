import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AltaCuentaController } from './alta-cuenta.controller';
import { AltaCuentaService } from './alta-cuenta.service';
import { ApiClientesClient } from '../clients/api-clientes.client';
import { ApiCuentasClient } from '../clients/api-cuentas.client';
import { AuditoriaService } from '../auditoria/auditoria.service';
import {
  AuditoriaAltaCuenta,
  AuditoriaSchema,
} from '../auditoria/auditoria.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: AuditoriaAltaCuenta.name, schema: AuditoriaSchema },
    ]),
  ],
  controllers: [AltaCuentaController],
  providers: [
    AltaCuentaService,
    ApiClientesClient,
    ApiCuentasClient,
    AuditoriaService,
  ],
})
export class AltaCuentaModule {}
