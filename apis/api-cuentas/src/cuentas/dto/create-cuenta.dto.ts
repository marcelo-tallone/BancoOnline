import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsUUID,
  Min,
} from 'class-validator';

export enum TipoCuenta {
  CAJA_AHORRO = 'caja_ahorro',
  CUENTA_CORRIENTE = 'cuenta_corriente',
}

export enum Moneda {
  ARS = 'ARS',
  USD = 'USD',
}

export class CreateCuentaDto {
  @ApiProperty({ description: 'UUID del cliente dueño' })
  @IsUUID()
  clienteId!: string;

  @ApiProperty({ enum: TipoCuenta })
  @IsEnum(TipoCuenta)
  tipo!: TipoCuenta;

  @ApiPropertyOptional({ enum: Moneda, default: Moneda.ARS })
  @IsOptional()
  @IsEnum(Moneda)
  moneda?: Moneda;

  @ApiPropertyOptional({ default: 0, minimum: 0 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  saldoInicial?: number;
}
