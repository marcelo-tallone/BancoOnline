import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';

// En Fase 2 solo exponemos el flag `activo` para modificar.
// El saldo NO se actualiza por este endpoint — se hace por operaciones
// específicas (crédito/débito) que se agregan cuando sume Movimientos.
export class UpdateCuentaDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}
