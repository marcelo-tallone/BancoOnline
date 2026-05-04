import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsOptional, IsUUID, Min } from 'class-validator';
import { Transform } from 'class-transformer';

export enum TipoMovimiento {
  DEBITO = 'debito',
  CREDITO = 'credito',
}

export class QueryMovimientosDto {
  @ApiPropertyOptional({ description: 'Filtrar por cuenta UUID' })
  @IsOptional()
  @IsUUID()
  cuentaId?: string;

  @ApiPropertyOptional({ description: 'Filtrar por número de cuenta' })
  @IsOptional()
  numeroCuenta?: string;

  @ApiPropertyOptional({ enum: TipoMovimiento })
  @IsOptional()
  @IsEnum(TipoMovimiento)
  tipo?: TipoMovimiento;

  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsInt()
  @Min(1)
  page?: number;

  @ApiPropertyOptional({ default: 20 })
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsInt()
  @Min(1)
  pageSize?: number;
}
