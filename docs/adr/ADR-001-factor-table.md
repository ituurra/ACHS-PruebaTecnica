# ADR-001 Uso de tabla de factores

## Contexto

La indemnización utiliza factores distintos según rangos de incapacidad.

## Decisión

La lógica de indemnización será implementada mediante una tabla de factores dentro del dominio.

La API REST sólo actuará como capa de entrada/salida y no contendrá reglas de negocio.

## Alternativas consideradas

- if/else encadenados
- switch
- tabla de configuración

## Consecuencias

- Más fácil agregar nuevos rangos
- Menor complejidad
- Más fácil de testear

- Requiere una búsqueda en la tabla
