import {
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import axios, { AxiosError, AxiosInstance } from 'axios';

export interface CuentaCreada {
  id: string;
  clienteId: string;
  numeroCuenta: string;
  tipo: string;
  moneda: string;
  saldo: string;
  activo: boolean;
  createdAt: string;
}

export interface CrearCuentaPayload {
  clienteId: string;
  tipo: 'caja_ahorro' | 'cuenta_corriente';
  moneda?: 'ARS' | 'USD';
  saldoInicial?: number;
}

@Injectable()
export class ApiCuentasClient {
  private readonly logger = new Logger(ApiCuentasClient.name);
  private readonly http: AxiosInstance;

  constructor() {
    this.http = axios.create({
      baseURL: process.env.API_CUENTAS_URL ?? 'http://localhost:3002/v1',
      timeout: 5000,
    });
  }

  async crear(payload: CrearCuentaPayload): Promise<CuentaCreada> {
    try {
      const { data } = await this.http.post('/cuentas', payload);
      return data.data as CuentaCreada;
    } catch (e) {
      throw this.mapError(e, `api-cuentas crear`);
    }
  }

  async eliminar(id: string): Promise<void> {
    try {
      await this.http.delete(`/cuentas/${id}`);
    } catch (e) {
      // Importante para la compensación: logueamos pero no tiramos la
      // excepción original; si la compensación falla, el caller se entera.
      throw this.mapError(e, `api-cuentas eliminar(${id})`);
    }
  }

  private mapError(e: unknown, ctx: string): HttpException {
    if (e instanceof AxiosError) {
      if (e.response) {
        const upstream = e.response.data?.error;
        return new HttpException(
          {
            message: upstream?.message ?? e.message,
            error: upstream?.code ?? 'UPSTREAM_ERROR',
          },
          e.response.status,
        );
      }
      this.logger.error(`${ctx} sin respuesta: ${e.message}`);
      return new ServiceUnavailableException(
        'api-cuentas no responde (timeout o red)',
      );
    }
    return new HttpException(
      'Error inesperado llamando a api-cuentas',
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  }
}
