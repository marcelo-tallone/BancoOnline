import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AltaCuentaService } from './alta-cuenta.service';
import { AltaCuentaDto } from './dto/alta-cuenta.dto';

@ApiTags('alta-cuenta')
@Controller('alta-cuenta')
export class AltaCuentaController {
  constructor(private readonly service: AltaCuentaService) {}

  @Post()
  @ApiOperation({
    summary: 'Orquesta el alta de una cuenta: valida cliente, crea cuenta y audita',
  })
  ejecutar(@Body() dto: AltaCuentaDto) {
    return this.service.ejecutar(dto);
  }

  @Get('/auditoria')
  @ApiOperation({ summary: 'Últimas 50 ejecuciones del orquestador' })
  auditoria() {
    return this.service.auditoriaReciente();
  }
}
