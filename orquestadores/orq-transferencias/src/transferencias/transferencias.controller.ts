import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { TransferenciasService } from './transferencias.service';
import { TransferenciaDto } from './dto/transferencia.dto';

@ApiTags('transferencias')
@Controller('transferencias')
export class TransferenciasController {
  constructor(private readonly service: TransferenciasService) {}

  @Post()
  @ApiOperation({ summary: 'Ejecutar una transferencia entre cuentas (vía MQ + ACE 12)' })
  ejecutar(@Body() dto: TransferenciaDto) {
    return this.service.ejecutar(dto);
  }

  @Get('auditoria')
  @ApiOperation({ summary: 'Últimas 50 auditorías de transferencias' })
  auditoria() {
    return this.service.auditoriaReciente();
  }
}
