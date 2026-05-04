export interface Movimiento {
  id: string;
  cuentaId: string;
  tipo: 'debito' | 'credito';
  monto: string;
  moneda: string;
  referenciaId: string | null;
  descripcion: string | null;
  cuentaContraparte: string | null;
  createdAt: string;
  cuenta?: {
    numeroCuenta: string;
    moneda: string;
  };
}
