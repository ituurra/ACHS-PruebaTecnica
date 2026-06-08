import { BadRequestException, Injectable } from '@nestjs/common';
import { calcularBeneficio } from './core/beneficio-calculator';
import { BeneficioValidationError, ResultadoBeneficio } from './core/beneficio.types';
import { CalcularBeneficioRequestDto } from './dto/calcular-beneficio.request.dto';

@Injectable()
export class BeneficiosService {
  calcular(request: CalcularBeneficioRequestDto): ResultadoBeneficio {
    try {
      return calcularBeneficio(request.sbm, request.grado, {
        granInvalidez: request.granInvalidez,
      });
    } catch (error) {
      if (error instanceof BeneficioValidationError) {
        throw new BadRequestException(error.message);
      }

      throw error;
    }
  }
}
