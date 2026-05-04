import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCuentaDto, Moneda } from './dto/create-cuenta.dto';
import { UpdateCuentaDto } from './dto/update-cuenta.dto';
import { QueryCuentasDto } from './dto/query-cuentas.dto';

@Injectable()
export class CuentasService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateCuentaDto) {
    const cliente = await this.prisma.cliente.findUnique({
      where: { id: dto.clienteId },
    });
    if (!cliente) {
      throw new NotFoundException(`Cliente ${dto.clienteId} no encontrado`);
    }

    const numeroCuenta = await this.generarNumeroCuenta();

    return this.prisma.cuenta.create({
      data: {
        clienteId: dto.clienteId,
        numeroCuenta,
        tipo: dto.tipo,
        moneda: dto.moneda ?? Moneda.ARS,
        saldo: new Prisma.Decimal(dto.saldoInicial ?? 0),
      },
    });
  }

  async findAll(query: QueryCuentasDto) {
    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 20;
    const skip = (page - 1) * pageSize;

    const where: Prisma.CuentaWhereInput = {};
    if (query.clienteId) where.clienteId = query.clienteId;
    if (query.numeroCuenta) where.numeroCuenta = query.numeroCuenta;
    if (query.tipo) where.tipo = query.tipo;
    if (query.moneda) where.moneda = query.moneda;
    if (query.activo !== undefined) where.activo = query.activo;

    const [items, total] = await this.prisma.$transaction([
      this.prisma.cuenta.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { numeroCuenta: 'asc' },
      }),
      this.prisma.cuenta.count({ where }),
    ]);

    return { items, total, page, pageSize };
  }

  async findOne(id: string) {
    const cuenta = await this.prisma.cuenta.findUnique({ where: { id } });
    if (!cuenta) throw new NotFoundException(`Cuenta ${id} no encontrada`);
    return cuenta;
  }

  async update(id: string, dto: UpdateCuentaDto) {
    await this.findOne(id);
    return this.prisma.cuenta.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    const cuenta = await this.findOne(id);
    const saldo = cuenta.saldo.toNumber();
    if (saldo !== 0) {
      throw new BadRequestException(
        'No se puede eliminar una cuenta con saldo distinto de cero',
      );
    }
    await this.prisma.cuenta.delete({ where: { id } });
  }

  // Genera número de cuenta en formato "000-NNNN" tomando el max + 1.
  // Simple y suficiente para Fase 2 (no es seguro bajo alta concurrencia;
  // cuando haga falta, se migra a secuencia Postgres o snowflake).
  private async generarNumeroCuenta(): Promise<string> {
    const last = await this.prisma.cuenta.findFirst({
      orderBy: { numeroCuenta: 'desc' },
      select: { numeroCuenta: true },
    });
    const nextN = last
      ? Number(last.numeroCuenta.split('-')[1] ?? '0') + 1
      : 1;
    return `000-${String(nextN).padStart(4, '0')}`;
  }
}
