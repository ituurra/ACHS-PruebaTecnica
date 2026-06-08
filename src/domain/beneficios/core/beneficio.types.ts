export type TipoBeneficio =
  | 'INDEMNIZACION'
  | 'PENSION_PARCIAL'
  | 'PENSION_TOTAL'
  | 'NINGUNO';

export type Periodicidad = 'UNICO' | 'MENSUAL' | null;

export interface OpcionesBeneficio {
  granInvalidez?: boolean;
}

export interface ResultadoBeneficio {
  tipoBeneficio: TipoBeneficio;
  monto: number;
  periodicidad: Periodicidad;
}

export class BeneficioValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'BeneficioValidationError';
  }
}
