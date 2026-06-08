export interface FactorRango {
  minInclusive: number;
  maxExclusive: number;
  factor: number;
}

export const FACTOR_TABLE: FactorRango[] = [
  { minInclusive: 15, maxExclusive: 17.5, factor: 1.5 },
  { minInclusive: 17.5, maxExclusive: 20, factor: 3.0 },
  { minInclusive: 20, maxExclusive: 22.5, factor: 4.5 },
  { minInclusive: 22.5, maxExclusive: 25, factor: 6.5 },
  { minInclusive: 25, maxExclusive: 27.5, factor: 7.5 },
  { minInclusive: 27.5, maxExclusive: 30, factor: 9.0 },
  { minInclusive: 30, maxExclusive: 32.5, factor: 10.5 },
  { minInclusive: 32.5, maxExclusive: 35, factor: 12.0 },
  { minInclusive: 35, maxExclusive: 37.5, factor: 13.5 },
  { minInclusive: 37.5, maxExclusive: 40, factor: 15.0 },
];

export function obtenerFactor(grado: number): number {
  const rango = FACTOR_TABLE.find(
    (entry) => grado >= entry.minInclusive && grado < entry.maxExclusive,
  );

  if (!rango) {
    throw new Error(`No existe factor para el grado ${grado}`);
  }

  return rango.factor;
}
