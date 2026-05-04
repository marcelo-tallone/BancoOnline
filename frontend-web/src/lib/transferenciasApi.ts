import { api } from './api';
import type {
  TransferenciaPayload,
  TransferenciaResultado,
} from '../types/transferencia';

export async function ejecutarTransferencia(
  payload: TransferenciaPayload,
): Promise<TransferenciaResultado> {
  const res = await api.post<TransferenciaResultado>('/transferencias', payload);
  return res.data;
}
