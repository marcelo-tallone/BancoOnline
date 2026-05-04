import {
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import axios, { AxiosInstance, AxiosError } from 'axios';

export interface ClienteResumen {
  id: string;
  dni: string;
  nombre: string;
  apellido: string;
  activo: boolean;
}

// Cliente HTTP de api-clientes. Aísla el orquestador de la forma
// concreta de respuesta (envelope { data, meta }).
@Injectable()
export class ApiClientesClient {
  private readonly logger = new Logger(ApiClientesClient.name);
  private readonly http: AxiosInstance;

  constructor() {
    this.http = axios.create({
      baseURL: process.env.API_CLIENTES_URL ?? 'http://localhost:3001/v1',
      timeout: 5000,
    });
  }

  async getById(id: string): Promise<ClienteResumen> {
    try {
      const { data } = await this.http.get(`/clientes/${id}`);
      return data.data as ClienteResumen;
    } catch (e) {
      throw this.mapError(e, `api-clientes getById(${id})`);
    }
  }

  private mapError(e: unknown, ctx: string): HttpException {
    if (e instanceof AxiosError) {
      if (e.response) {
        // Propaga el status del downstream para que el caller vea 404, 400, etc.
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
        'api-clientes no responde (timeout o red)',
      );
    }
    return new HttpException(
      'Error inesperado llamando a api-clientes',
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  }
}
