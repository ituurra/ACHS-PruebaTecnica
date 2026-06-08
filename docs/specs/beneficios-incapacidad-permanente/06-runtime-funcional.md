# Runtime Funcional

El proyecto expone una API REST usando NestJS.

## Swagger

La documentación interactiva estará disponible en:

[Swagger UI](http://localhost:3000/api)

## Endpoint principal

POST /beneficios/incapacidad-permanente/calcular

## Ejemplo request

{
  "sbm": 1000000,
  "grado": 70,
  "granInvalidez": true
}

## Ejemplo response

{
  "tipoBeneficio": "PENSION_TOTAL",
  "monto": 1000000,
  "periodicidad": "MENSUAL"
}

## Comandos esperados

npm install
npm run start:dev
npm run test
