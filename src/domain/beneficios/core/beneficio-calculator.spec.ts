import { calcularBeneficio } from './beneficio-calculator';
import { BeneficioValidationError } from './beneficio.types';
import { obtenerFactor } from './factor-table';

const SBM = 1_000_000;

describe('factor-table', () => {
  it('debe retornar factor 1.5 para grado 15', () => {
    expect(obtenerFactor(15)).toBe(1.5);
  });

  it('debe retornar factor 3.0 para grado 17.5', () => {
    expect(obtenerFactor(17.5)).toBe(3.0);
  });

  it('debe retornar factor 15.0 para grado 39.99', () => {
    expect(obtenerFactor(39.99)).toBe(15.0);
  });
});

describe('calcularBeneficio', () => {
  it('grado 14.99 debe retornar NINGUNO', () => {
    expect(calcularBeneficio(SBM, 14.99)).toEqual({
      tipoBeneficio: 'NINGUNO',
      monto: 0,
      periodicidad: null,
    });
  });

  it('grado 15 debe retornar INDEMNIZACION con factor 1.5', () => {
    expect(calcularBeneficio(SBM, 15)).toEqual({
      tipoBeneficio: 'INDEMNIZACION',
      monto: 1_500_000,
      periodicidad: 'UNICO',
    });
  });

  it('grado 17.5 debe retornar INDEMNIZACION con factor 3.0', () => {
    expect(calcularBeneficio(SBM, 17.5)).toEqual({
      tipoBeneficio: 'INDEMNIZACION',
      monto: 3_000_000,
      periodicidad: 'UNICO',
    });
  });

  it('grado 39.99 debe retornar INDEMNIZACION con factor 15.0', () => {
    expect(calcularBeneficio(SBM, 39.99)).toEqual({
      tipoBeneficio: 'INDEMNIZACION',
      monto: 15_000_000,
      periodicidad: 'UNICO',
    });
  });

  it('grado 40 debe retornar PENSION_PARCIAL', () => {
    expect(calcularBeneficio(SBM, 40)).toEqual({
      tipoBeneficio: 'PENSION_PARCIAL',
      monto: 300_000,
      periodicidad: 'MENSUAL',
    });
  });

  it('grado 69.99 debe retornar PENSION_PARCIAL', () => {
    expect(calcularBeneficio(SBM, 69.99)).toEqual({
      tipoBeneficio: 'PENSION_PARCIAL',
      monto: 300_000,
      periodicidad: 'MENSUAL',
    });
  });

  it('grado 70 debe retornar PENSION_TOTAL', () => {
    expect(calcularBeneficio(SBM, 70)).toEqual({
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

  it('debe lanzar error si sbm <= 0', () => {
    expect(() => calcularBeneficio(0, 50)).toThrow(BeneficioValidationError);
    expect(() => calcularBeneficio(-1, 50)).toThrow(BeneficioValidationError);
  });

  it('debe lanzar error si grado < 0', () => {
    expect(() => calcularBeneficio(SBM, -1)).toThrow(BeneficioValidationError);
  });

  it('debe lanzar error si grado > 100', () => {
    expect(() => calcularBeneficio(SBM, 101)).toThrow(BeneficioValidationError);
  });
});
