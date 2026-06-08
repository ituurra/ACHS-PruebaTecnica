import { calcularBeneficio } from './beneficio-calculator';

import { BeneficioValidationError } from './beneficio.types';

import { obtenerFactor } from './factor-table';

const SBM = 1_000_000;

const RANGOS_FACTOR = [
  [15, 1.5],

  [17.5, 3.0],

  [20, 4.5],

  [22.5, 6.5],

  [25, 7.5],

  [27.5, 9.0],

  [30, 10.5],

  [32.5, 12.0],

  [35, 13.5],

  [37.5, 15.0],
] as const;

describe('factor-table', () => {
  it.each(RANGOS_FACTOR)(
    'grado %s debe retornar factor %s',

    (grado, factor) => {
      expect(obtenerFactor(grado)).toBe(factor);
    },
  );

  it('grado 39.99 debe retornar factor 15.0 (limite superior ultimo rango)', () => {
    expect(obtenerFactor(39.99)).toBe(15.0);
  });
});

describe('calcularBeneficio', () => {
  describe('sin beneficio', () => {
    it('grado 0 debe retornar NINGUNO', () => {
      expect(calcularBeneficio(SBM, 0)).toEqual({
        tipoBeneficio: 'NINGUNO',

        monto: 0,

        periodicidad: null,
      });
    });

    it('grado 14.99 debe retornar NINGUNO', () => {
      expect(calcularBeneficio(SBM, 14.99)).toEqual({
        tipoBeneficio: 'NINGUNO',

        monto: 0,

        periodicidad: null,
      });
    });
  });

  describe('indemnizacion', () => {
    it.each(RANGOS_FACTOR)(
      'grado %s debe retornar INDEMNIZACION con monto SBM * %s',

      (grado, factor) => {
        expect(calcularBeneficio(SBM, grado)).toEqual({
          tipoBeneficio: 'INDEMNIZACION',

          monto: SBM * factor,

          periodicidad: 'UNICO',
        });
      },
    );

    it('grado 39.99 debe retornar INDEMNIZACION con factor 15.0', () => {
      expect(calcularBeneficio(SBM, 39.99)).toEqual({
        tipoBeneficio: 'INDEMNIZACION',

        monto: 15_000_000,

        periodicidad: 'UNICO',
      });
    });
  });

  describe('pension parcial', () => {
    it.each([40, 45, 69.99])(
      'grado %s debe retornar PENSION_PARCIAL con 30% del SBM',

      (grado) => {
        expect(calcularBeneficio(SBM, grado)).toEqual({
          tipoBeneficio: 'PENSION_PARCIAL',

          monto: 300_000,

          periodicidad: 'MENSUAL',
        });
      },
    );
  });

  describe('pension total', () => {
    it.each([70, 100])(
      'grado %s debe retornar PENSION_TOTAL con 70% del SBM',

      (grado) => {
        expect(calcularBeneficio(SBM, grado)).toEqual({
          tipoBeneficio: 'PENSION_TOTAL',

          monto: 700_000,

          periodicidad: 'MENSUAL',
        });
      },
    );
  });

  describe('gran invalidez', () => {
    it('granInvalidez false no debe modificar el monto base', () => {
      expect(calcularBeneficio(SBM, 70, { granInvalidez: false })).toEqual({
        tipoBeneficio: 'PENSION_TOTAL',

        monto: 700_000,

        periodicidad: 'MENSUAL',
      });
    });

    it('granInvalidez true en INDEMNIZACION debe sumar 30% del SBM al monto base', () => {
      expect(calcularBeneficio(SBM, 15, { granInvalidez: true })).toEqual({
        tipoBeneficio: 'INDEMNIZACION',

        monto: 1_800_000,

        periodicidad: 'UNICO',
      });
    });

    it('granInvalidez true en PENSION_PARCIAL debe sumar 30% del SBM al monto base', () => {
      expect(calcularBeneficio(SBM, 45, { granInvalidez: true })).toEqual({
        tipoBeneficio: 'PENSION_PARCIAL',

        monto: 600_000,

        periodicidad: 'MENSUAL',
      });
    });

    it('granInvalidez true en PENSION_TOTAL debe sumar 30% del SBM al monto base', () => {
      expect(calcularBeneficio(SBM, 70, { granInvalidez: true })).toEqual({
        tipoBeneficio: 'PENSION_TOTAL',

        monto: 1_000_000,

        periodicidad: 'MENSUAL',
      });
    });
  });

  describe('validaciones', () => {
    it('debe lanzar error si sbm <= 0', () => {
      expect(() => calcularBeneficio(0, 50)).toThrow(BeneficioValidationError);

      expect(() => calcularBeneficio(-1, 50)).toThrow(BeneficioValidationError);
    });

    it('debe lanzar error si grado < 0', () => {
      expect(() => calcularBeneficio(SBM, -1)).toThrow(
        BeneficioValidationError,
      );
    });

    it('debe lanzar error si grado > 100', () => {
      expect(() => calcularBeneficio(SBM, 101)).toThrow(
        BeneficioValidationError,
      );
    });
  });
});
