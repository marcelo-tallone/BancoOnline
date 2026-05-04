export interface TransferenciaPayload {
  cuentaOrigen: string;
  cuentaDestino: string;
  monto: number;
  moneda?: 'ARS' | 'USD';
  descripcion?: string;
}

export interface TransferenciaResultado {
  requestId: string;
  status: string;
  cuentaOrigen: string;
  cuentaDestino: string;
  monto: number;
  moneda: string;
  descripcion?: string;
  aceResponse: Record<string, unknown>;
}
