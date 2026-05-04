import { Controller, Get, Param, ParseUUIDPipe, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { MovimientosService } from './movimientos.service';
import { QueryMovimientosDto } from './dto/query-movimientos.dto';

@ApiTags('movimientos')
@Controller('movimientos')
export class MovimientosController {
  constructor(private readonly movimientos: MovimientosService) {}

  @Get()
  @ApiOperation({ summary: 'Listar movimientos con filtros' })
  findAll(@Query() query: QueryMovimientosDto) {
    return this.movimientos.findAll(query);
  }

  @Get('cuenta/:cuentaId')
  @ApiOperation({ summary: 'Movimientos de una cuenta específica (últimos 50)' })
  findByCuenta(@Param('cuentaId', new ParseUUIDPipe()) cuentaId: string) {
    return this.movimientos.findByCuenta(cuentaId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un movimiento por UUID' })
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.movimientos.findOne(id);
  }
}
