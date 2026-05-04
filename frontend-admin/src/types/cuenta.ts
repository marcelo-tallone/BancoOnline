export interface Cuenta {
  id: string;
  clienteId: string;
  numeroCuenta: string;
  tipo: 'caja_ahorro' | 'cuenta_corriente';
  moneda: 'ARS' | 'USD';
  saldo: string; // Decimal llega como string
  activo: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AltaCuentaPayload {
  clienteId: string;
  tipo: 'caja_ahorro' | 'cuenta_corriente';
  moneda?: 'ARS' | 'USD';
  saldoInicial?: number;
}

export interface AltaCuentaResultado {
  requestId: string;
  cliente: { id: string; nombre: string; apellido: string };
  cuenta: Cuenta;
}
