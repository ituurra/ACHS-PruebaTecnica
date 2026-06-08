# Reglas de negocio

## Sin beneficio

Si grado < 15:

- tipoBeneficio: NINGUNO
- monto: 0
- periodicidad: null

## Indemnización

Si 15 <= grado < 40:

- tipoBeneficio: INDEMNIZACION
- monto: SBM * factor
- periodicidad: UNICO

## Pensión parcial

Si 40 <= grado < 70:

- tipoBeneficio: PENSION_PARCIAL
- monto: SBM * 0.30
- periodicidad: MENSUAL

## Pensión total

Si grado >= 70:

- tipoBeneficio: PENSION_TOTAL
- monto: SBM * 0.70
- periodicidad: MENSUAL

## Gran invalidez

Si opciones.granInvalidez = true:

- se suma SBM * 0.30 al monto base.
