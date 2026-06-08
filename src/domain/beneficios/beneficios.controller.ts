import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { BeneficiosService } from './beneficios.service';
import { CalcularBeneficioRequestDto } from './dto/calcular-beneficio.request.dto';
import { CalcularBeneficioResponseDto } from './dto/calcular-beneficio.response.dto';

@ApiTags('Beneficios - Incapacidad permanente')
@Controller('beneficios/incapacidad-permanente')
export class BeneficiosController {
  constructor(private readonly beneficiosService: BeneficiosService) {}

  @Post('calcular')
  @ApiOperation({ summary: 'Calcula el beneficio por incapacidad permanente' })
  @ApiResponse({ status: 201, type: CalcularBeneficioResponseDto })
  @ApiResponse({ status: 400, description: 'Request inválido' })
  calcular(
    @Body() request: CalcularBeneficioRequestDto,
  ): CalcularBeneficioResponseDto {
    return this.beneficiosService.calcular(request);
  }
}
