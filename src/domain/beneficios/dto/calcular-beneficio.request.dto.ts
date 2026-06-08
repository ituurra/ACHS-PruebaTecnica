import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsNumber,
  IsOptional,
  Max,
  Min,
} from 'class-validator';

export class CalcularBeneficioRequestDto {
  @ApiProperty({ example: 1000000, description: 'Sueldo Base Mensual' })
  @Type(() => Number)
  @IsNumber()
  @Min(0.000001, { message: 'sbm debe ser mayor a 0' })
  sbm!: number;

  @ApiProperty({ example: 45, description: 'Grado de incapacidad (0-100)' })
  @Type(() => Number)
  @IsNumber()
  @Min(0, { message: 'grado debe estar entre 0 y 100' })
  @Max(100, { message: 'grado debe estar entre 0 y 100' })
  grado!: number;

  @ApiPropertyOptional({ example: false, default: false })
  @IsOptional()
  @IsBoolean()
  granInvalidez?: boolean;
}
