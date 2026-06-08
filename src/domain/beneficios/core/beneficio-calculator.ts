import {
  BeneficioValidationError,
  OpcionesBeneficio,
  ResultadoBeneficio,
} from './beneficio.types';
import { obtenerFactor } from './factor-table';

const PORCENTAJE_PENSION_PARCIAL = 0.3;
const PORCENTAJE_PENSION_TOTAL = 0.7;
const PORCENTAJE_GRAN_INVALIDEZ = 0.3;
const GRADO_MINIMO_BENEFICIO = 15;
const GRADO_MINIMO_PENSION_PARCIAL = 40;
const GRADO_MINIMO_PENSION_TOTAL = 70;

function validarEntradas(sbm: number, grado: number): void {
  if (sbm <= 0) {
    throw new BeneficioValidationError('sbm debe ser mayor a 0');
  }

  if (grado < 0 || grado > 100) {
    throw new BeneficioValidationError('grado debe estar entre 0 y 100');
  }
}

function aplicarGranInvalidez(
  monto: number,
  sbm: number,
  granInvalidez: boolean,
): number {
  if (!granInvalidez) {
    return monto;
  }

  return monto + sbm * PORCENTAJE_GRAN_INVALIDEZ;
}

export function calcularBeneficio(
  sbm: number,
  grado: number,
  opciones: OpcionesBeneficio = {},
): ResultadoBeneficio {
  validarEntradas(sbm, grado);

  const granInvalidez = opciones.granInvalidez ?? false;

  if (grado < GRADO_MINIMO_BENEFICIO) {
    return {
      tipoBeneficio: 'NINGUNO',
      monto: 0,
      periodicidad: null,
    };
  }

  if (grado < GRADO_MINIMO_PENSION_PARCIAL) {
    return {
      tipoBeneficio: 'INDEMNIZACION',
      monto: aplicarGranInvalidez(
        sbm * obtenerFactor(grado),
        sbm,
        granInvalidez,
      ),
      periodicidad: 'UNICO',
    };
  }

  if (grado < GRADO_MINIMO_PENSION_TOTAL) {
    return {
      tipoBeneficio: 'PENSION_PARCIAL',
      monto: aplicarGranInvalidez(
        sbm * PORCENTAJE_PENSION_PARCIAL,
        sbm,
        granInvalidez,
      ),
      periodicidad: 'MENSUAL',
    };
  }

  return {
    tipoBeneficio: 'PENSION_TOTAL',
    monto: aplicarGranInvalidez(
      sbm * PORCENTAJE_PENSION_TOTAL,
      sbm,
      granInvalidez,
    ),
    periodicidad: 'MENSUAL',
  };
}
