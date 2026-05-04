import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Observable, map } from 'rxjs';

// Envuelve toda respuesta exitosa en { data, meta } según la convención
// definida en ARCHITECTURE.md sección 7.
@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const req = context.switchToHttp().getRequest();
    const requestId = req.headers['x-request-id'] ?? randomUUID();

    return next.handle().pipe(
      map((data) => ({
        data,
        meta: { requestId, timestamp: new Date().toISOString() },
      })),
    );
  }
}
