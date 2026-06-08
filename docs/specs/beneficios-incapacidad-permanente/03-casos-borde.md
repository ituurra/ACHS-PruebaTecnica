# Casos borde

- grado = 14.99 → NINGUNO
- grado = 15 → INDEMNIZACION factor 1.5
- grado = 17.5 → INDEMNIZACION factor 3.0
- grado = 39.99 → INDEMNIZACION factor 15.0
- grado = 40 → PENSION_PARCIAL
- grado = 69.99 → PENSION_PARCIAL
- grado = 70 → PENSION_TOTAL
- granInvalidez true suma 30% del SBM
- sbm <= 0 debe lanzar error
- grado < 0 debe lanzar error
- grado > 100 debe lanzar error
