# Appointments Service (Full)
Reto Técnico Rimac.

## Estructura

- `src/handlers` — Lambdas.
- `src/services` — Casos de uso.
- `src/repositories` — Implementaciones para DynamoDB y MySQL(Simulamos).
- `src/infra` — Clientes AWS compartidos.

## Deploy

1. Configura AWS credentials.
2. `npm install`
2. `npm ci`
3. `npm run build`
4. `sls deploy --stage dev`

