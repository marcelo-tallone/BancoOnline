# api-clientes

Tallone Bank — Capa 4 (APIs de negocio). CRUD de clientes sobre PostgreSQL vía Prisma.

## Requisitos

- Node.js 20+
- Postgres corriendo (ver `docker-compose.yml` en la raíz del proyecto).

## Setup

```bash
cp .env.example .env
npm install
npx prisma generate
npm run start:dev
```

La API queda en `http://localhost:3001/v1/clientes`. Swagger en `http://localhost:3001/docs`.

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST   | `/v1/clientes`         | Crear cliente |
| GET    | `/v1/clientes`         | Listar con filtros `?q=&activo=&page=&pageSize=` |
| GET    | `/v1/clientes/:id`     | Obtener por UUID |
| PATCH  | `/v1/clientes/:id`     | Actualización parcial |
| DELETE | `/v1/clientes/:id`     | Eliminar |

## Pruebas rápidas con curl

```bash
# Listar
curl -s http://localhost:3001/v1/clientes | jq

# Buscar por texto
curl -s "http://localhost:3001/v1/clientes?q=Tallone" | jq

# Crear
curl -s -X POST http://localhost:3001/v1/clientes \
  -H "Content-Type: application/json" \
  -d '{"dni":"99887766","nombre":"Test","apellido":"User","email":"test@x.com"}' | jq
```

## Notas

- El schema de Prisma (`prisma/schema.prisma`) refleja las tablas creadas por `infra/postgres/init.sql`. En Fase 1 no usamos `prisma migrate` — init.sql es la fuente de verdad.
- Las respuestas usan el envelope `{ data, meta }` / `{ error, meta }` definido en `ARCHITECTURE.md` §7.
