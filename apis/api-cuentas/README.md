# api-cuentas

Tallone Bank — Capa 4. CRUD de cuentas bancarias sobre PostgreSQL vía Prisma. Puerto **3002**.

## Setup

```bash
cp .env.example .env
npm install
npx prisma generate
npm run start:dev
```

Swagger: http://localhost:3002/docs

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST   | `/v1/cuentas`     | Crear cuenta (genera número) |
| GET    | `/v1/cuentas`     | Listar con filtros `?clienteId=&tipo=&moneda=&activo=` |
| GET    | `/v1/cuentas/:id` | Obtener por UUID |
| PATCH  | `/v1/cuentas/:id` | Activar/desactivar |
| DELETE | `/v1/cuentas/:id` | Eliminar (solo si saldo = 0) |

## Reglas de negocio

- **Número de cuenta:** autogenerado formato `000-NNNN`, secuencial por `max+1`.
- **Creación valida** que `clienteId` exista.
- **No se actualiza el saldo** por PATCH — se hará por endpoints de crédito/débito cuando entren Movimientos.
- **Eliminación** requiere `saldo = 0`.
- **Cajas de ahorro no pueden tener saldo negativo** (constraint a nivel DB).

## Pruebas rápidas

```bash
# Listar cuentas del Marcelo (DNI 20111222). Primero buscar su clienteId
CLIENTE_ID=$(curl -s "http://localhost:3001/v1/clientes?q=20111222" | jq -r '.data.items[0].id')

curl -s "http://localhost:3002/v1/cuentas?clienteId=$CLIENTE_ID" | jq

# Crear una cuenta nueva
curl -s -X POST http://localhost:3002/v1/cuentas \
  -H "Content-Type: application/json" \
  -d "{\"clienteId\":\"$CLIENTE_ID\",\"tipo\":\"caja_ahorro\",\"moneda\":\"ARS\",\"saldoInicial\":1000}" | jq
```
