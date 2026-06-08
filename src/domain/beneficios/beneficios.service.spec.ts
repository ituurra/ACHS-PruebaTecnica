import { BadRequestException } from '@nestjs/common';
import { BeneficiosService } from './beneficios.service';

describe('BeneficiosService', () => {
  const service = new BeneficiosService();

  it('debe calcular beneficio desde el dominio', () => {
    expect(
      service.calcular({
        sbm: 1_000_000,
        grado: 45,
        granInvalidez: false,
      }),
    ).toEqual({
      tipoBeneficio: 'PENSION_PARCIAL',
      monto: 300_000,
      periodicidad: 'MENSUAL',
    });
  });

  it('debe propagar granInvalidez al dominio', () => {
    expect(
      service.calcular({
        sbm: 1_000_000,
        grado: 70,
        granInvalidez: true,
      }),
    ).toEqual({
      tipoBeneficio: 'PENSION_TOTAL',
      monto: 1_000_000,
      periodicidad: 'MENSUAL',
    });
  });

  it('debe retornar BadRequestException si sbm es invalido', () => {
    expect(() =>
      service.calcular({
        sbm: 0,
        grado: 50,
      }),
    ).toThrow(BadRequestException);
  });

  it('debe retornar BadRequestException si grado es invalido', () => {
    expect(() =>
      service.calcular({
        sbm: 1_000_000,
        grado: 101,
      }),
    ).toThrow(BadRequestException);
  });
});
