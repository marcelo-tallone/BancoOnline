import { api } from './api';
import type { Cliente, Paginated } from '../types/cliente';

export interface ListClientesParams {
  q?: string;
  activo?: boolean;
  page?: number;
  pageSize?: number;
}

export async function listClientes(
  params: ListClientesParams = {},
): Promise<Paginated<Cliente>> {
  const res = await api.get<Paginated<Cliente>>('/clientes', { params });
  return res.data;
}

export async function getCliente(id: string): Promise<Cliente> {
  const res = await api.get<Cliente>(`/clientes/${id}`);
  return res.data;
}
