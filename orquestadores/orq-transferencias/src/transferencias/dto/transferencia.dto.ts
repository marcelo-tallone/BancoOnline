import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export enum Moneda {
  ARS = 'ARS',
  USD = 'USD',
}

export class TransferenciaDto {
  @ApiProperty({ description: 'Número de cuenta origen (ej: 000-0001)' })
  @IsString()
  @IsNotEmpty()
  cuentaOrigen!: string;

  @ApiProperty({ description: 'Número de cuenta destino (ej: 000-0004)' })
  @IsString()
  @IsNotEmpty()
  cuentaDestino!: string;

  @ApiProperty({ description: 'Monto a transferir', example: 1000 })
  @IsNumber()
  @Min(0.01)
  monto!: number;

  @ApiPropertyOptional({ enum: Moneda, default: Moneda.ARS })
  @IsOptional()
  @IsEnum(Moneda)
  moneda?: Moneda;

  @ApiPropertyOptional({ description: 'Descripción o concepto' })
  @IsOptional()
  @IsString()
  descripcion?: string;
}
