import { api } from './api';
import type { Movimiento } from '../types/movimiento';
import type { Paginated } from '../types/cliente';

export async function listMovimientosDeCuenta(
  cuentaId: string,
): Promise<{ cuenta: { id: string; numeroCuenta: string; saldo: string }; movimientos: Movimiento[] }> {
  const res = await api.get(`/movimientos/cuenta/${cuentaId}`);
  return res.data;
}

export async function listMovimientos(
  params?: { numeroCuenta?: string; tipo?: string; page?: number; pageSize?: number },
): Promise<Paginated<Movimiento>> {
  const res = await api.get<Paginated<Movimiento>>('/movimientos', { params });
  return res.data;
}
