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
import { ClientesService } from './clientes.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { QueryClientesDto } from './dto/query-clientes.dto';

@ApiTags('clientes')
@Controller('clientes')
export class ClientesController {
  constructor(private readonly clientes: ClientesService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un cliente' })
  create(@Body() dto: CreateClienteDto) {
    return this.clientes.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar clientes (con filtros y paginación)' })
  findAll(@Query() query: QueryClientesDto) {
    return this.clientes.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un cliente por UUID' })
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.clientes.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar parcialmente un cliente' })
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateClienteDto,
  ) {
    return this.clientes.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Eliminar un cliente (hard delete)' })
  remove(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.clientes.remove(id);
  }
}
