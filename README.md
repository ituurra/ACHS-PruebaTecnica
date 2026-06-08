# ACHS — Beneficios por incapacidad permanente

API NestJS para calcular beneficios económicos según **SBM** y **grado de incapacidad permanente**.

Especificaciones en `docs/specs/beneficios-incapacidad-permanente/`.

## Instalación

```bash
npm install
```

## Ejecutar

```bash
npm run start:dev
```

- API: `http://localhost:3000`
- Swagger: [http://localhost:3000/api](http://localhost:3000/api)

## Tests

```bash
npm test
npm run test:e2e
```

## Estructura

```text
src/domain/beneficios/
├── core/                    # Lógica pura (calculator, factor-table)
├── dto/                     # Request/response
├── beneficios.controller.ts
├── beneficios.service.ts
└── beneficios.module.ts
```

## Ejemplo curl

```bash
curl -X POST http://localhost:3000/beneficios/incapacidad-permanente/calcular \
  -H "Content-Type: application/json" \
  -d "{\"sbm\": 1000000, \"grado\": 70, \"granInvalidez\": true}"
```
