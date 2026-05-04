import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { QueryMovimientosDto } from './dto/query-movimientos.dto';

@Injectable()
export class MovimientosService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: QueryMovimientosDto) {
    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 20;
    const skip = (page - 1) * pageSize;

    const where: Prisma.MovimientoWhereInput = {};
    if (query.cuentaId) where.cuentaId = query.cuentaId;
    if (query.numeroCuenta) where.cuenta = { numeroCuenta: query.numeroCuenta };
    if (query.tipo) where.tipo = query.tipo;

    const [items, total] = await this.prisma.$transaction([
      this.prisma.movimiento.findMany({
        where,
        skip,
        take: pageSize,
        orderBy: { createdAt: 'desc' },
        include: { cuenta: { select: { numeroCuenta: true, moneda: true } } },
      }),
      this.prisma.movimiento.count({ where }),
    ]);

    return { items, total, page, pageSize };
  }

  async findOne(id: string) {
    const mov = await this.prisma.movimiento.findUnique({
      where: { id },
      include: { cuenta: { select: { numeroCuenta: true, moneda: true } } },
    });
    if (!mov) throw new NotFoundException(`Movimiento ${id} no encontrado`);
    return mov;
  }

  async findByCuenta(cuentaId: string) {
    const cuenta = await this.prisma.cuenta.findUnique({ where: { id: cuentaId } });
    if (!cuenta) throw new NotFoundException(`Cuenta ${cuentaId} no encontrada`);

    const movimientos = await this.prisma.movimiento.findMany({
      where: { cuentaId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    return { cuenta: { id: cuenta.id, numeroCuenta: cuenta.numeroCuenta, saldo: cuenta.saldo }, movimientos };
  }
}
