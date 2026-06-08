import { ApiProperty } from '@nestjs/swagger';
import {
  Periodicidad,
  ResultadoBeneficio,
  TipoBeneficio,
} from '../core/beneficio.types';

export class CalcularBeneficioResponseDto implements ResultadoBeneficio {
  @ApiProperty({
    enum: ['INDEMNIZACION', 'PENSION_PARCIAL', 'PENSION_TOTAL', 'NINGUNO'],
  })
  tipoBeneficio!: TipoBeneficio;

  @ApiProperty({ example: 300000 })
  monto!: number;

  @ApiProperty({
    enum: ['UNICO', 'MENSUAL'],
    nullable: true,
    example: 'MENSUAL',
  })
  periodicidad!: Periodicidad;
}
