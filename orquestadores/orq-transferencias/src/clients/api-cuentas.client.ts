import {
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import axios, { AxiosError, AxiosInstance } from 'axios';
import { CacheService } from '../cache/cache.service';

export interface CuentaResumen {
  id: string;
  clienteId: string;
  numeroCuenta: string;
  tipo: string;
  moneda: string;
  saldo: string;
  activo: boolean;
}

@Injectable()
export class ApiCuentasClient {
  private readonly logger = new Logger(ApiCuentasClient.name);
  private readonly http: AxiosInstance;

  private static readonly CACHE_TTL = 30;

  constructor(private readonly cache: CacheService) {
    this.http = axios.create({
      baseURL: process.env.API_CUENTAS_URL ?? 'http://localhost:3002/v1',
      timeout: 5000,
    });
  }

  private cacheKey(numeroCuenta: string) {
    return `cuenta:${numeroCuenta}`;
  }

  async getById(id: string): Promise<CuentaResumen> {
    try {
      const { data } = await this.http.get(`/cuentas/${id}`);
      return data.data as CuentaResumen;
    } catch (e) {
      throw this.mapError(e, `api-cuentas getById(${id})`);
    }
  }

  async getByNumeroCuenta(numeroCuenta: string): Promise<CuentaResumen> {
    const cached = await this.cache.get<CuentaResumen>(this.cacheKey(numeroCuenta));
    if (cached) {
      this.logger.debug(`Cache HIT para cuenta ${numeroCuenta}`);
      return cached;
    }

    try {
      const { data } = await this.http.get('/cuentas', {
        params: { numeroCuenta },
      });
      const items = data.data?.items;
      if (!items || items.length === 0) {
        throw new HttpException(
          { message: `Cuenta ${numeroCuenta} no encontrada`, error: 'NOT_FOUND' },
          HttpStatus.NOT_FOUND,
        );
      }
      const cuenta = items[0] as CuentaResumen;
      await this.cache.set(this.cacheKey(numeroCuenta), cuenta, ApiCuentasClient.CACHE_TTL);
      this.logger.debug(`Cache MISS para cuenta ${numeroCuenta} — guardado en Redis`);
      return cuenta;
    } catch (e) {
      if (e instanceof HttpException) throw e;
      throw this.mapError(e, `api-cuentas getByNumeroCuenta(${numeroCuenta})`);
    }
  }

  async invalidarCache(...numerosCuenta: string[]) {
    await this.cache.del(...numerosCuenta.map((n) => this.cacheKey(n)));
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
      return new ServiceUnavailableException('api-cuentas no responde');
    }
    return new HttpException(
      'Error inesperado llamando a api-cuentas',
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  }
}
