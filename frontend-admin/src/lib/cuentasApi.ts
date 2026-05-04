import { api } from './api';
import type {
  AltaCuentaPayload,
  AltaCuentaResultado,
  Cuenta,
} from '../types/cuenta';
import type { Paginated } from '../types/cliente';

export async function listCuentasDeCliente(
  clienteId: string,
): Promise<Paginated<Cuenta>> {
  const res = await api.get<Paginated<Cuenta>>('/cuentas', {
    params: { clienteId, pageSize: 50 },
  });
  return res.data;
}

export async function altaCuenta(
  payload: AltaCuentaPayload,
): Promise<AltaCuentaResultado> {
  const res = await api.post<AltaCuentaResultado>('/alta-cuenta', payload);
  return res.data;
}
