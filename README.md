# ACHS — Beneficios por incapacidad permanente

API NestJS para calcular beneficios económicos según **SBM** y **grado de incapacidad permanente**.

Desarrollo guiado por especificaciones en `docs/specs/beneficios-incapacidad-permanente/`.

## Requisitos

- Node.js 18+
- npm

## Instalación

```bash
npm install
```

## Ejecutar el proyecto

```bash
# desarrollo
npm run start:dev

# producción
npm run build
npm run start:prod
```

- API: `http://localhost:3000`
- Swagger: [http://localhost:3000/api](http://localhost:3000/api)

## Ejecutar tests

```bash
# unitarios
npm test

# e2e
npm run test:e2e

# cobertura
npm run test:cov
```

## Endpoint principal

`POST /beneficios/incapacidad-permanente/calcular`

### Ejemplo con curl

```bash
curl -X POST http://localhost:3000/beneficios/incapacidad-permanente/calcular \
  -H "Content-Type: application/json" \
  -d "{\"sbm\": 1000000, \"grado\": 70, \"granInvalidez\": true}"
```

### Respuesta esperada

```json
{
  "tipoBeneficio": "PENSION_TOTAL",
  "monto": 1000000,
  "periodicidad": "MENSUAL"
}
```

## Estructura del código

```text
src/beneficios/incapacidad-permanente/
├── domain/           # Reglas de negocio puras
├── application/      # Casos de uso
└── infrastructure/   # HTTP, DTOs, módulo Nest
```

La lógica de cálculo vive en `domain/beneficio-calculator.ts`. La tabla de factores está en `domain/factor-table.ts` (ADR-001).
