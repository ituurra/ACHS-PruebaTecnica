# Contrato API

## Endpoint

POST /beneficios/incapacidad-permanente/calcular

## Request

{
  "sbm": 1000000,
  "grado": 45,
  "granInvalidez": false
}

## Response

{
  "tipoBeneficio": "PENSION_PARCIAL",
  "monto": 300000,
  "periodicidad": "MENSUAL"
}

## Validaciones

- sbm debe ser mayor a 0
- grado debe estar entre 0 y 100
- granInvalidez es opcional
