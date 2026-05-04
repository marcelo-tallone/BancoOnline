import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CuentasService } from './cuentas.service';
import { CreateCuentaDto } from './dto/create-cuenta.dto';
import { UpdateCuentaDto } from './dto/update-cuenta.dto';
import { QueryCuentasDto } from './dto/query-cuentas.dto';

@ApiTags('cuentas')
@Controller('cuentas')
export class CuentasController {
  constructor(private readonly cuentas: CuentasService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una cuenta para un cliente' })
  create(@Body() dto: CreateCuentaDto) {
    return this.cuentas.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar cuentas con filtros' })
  findAll(@Query() query: QueryCuentasDto) {
    return this.cuentas.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una cuenta por UUID' })
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.cuentas.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar cuenta (activar/desactivar)' })
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateCuentaDto,
  ) {
    return this.cuentas.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Eliminar una cuenta (solo si saldo = 0)' })
  remove(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.cuentas.remove(id);
  }
}
