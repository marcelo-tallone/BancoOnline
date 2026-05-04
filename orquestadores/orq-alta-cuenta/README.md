# orq-alta-cuenta

Tallone Bank — Capa 3. Orquestador "Alta de cuenta". Puerto **3010**.

Coordina dos APIs de negocio (`api-clientes` y `api-cuentas`) y registra auditoría en MongoDB. Primer ejemplo concreto de la Capa 3 del proyecto.

## Qué hace

`POST /v1/alta-cuenta` ejecuta este flujo:

1. **Valida el cliente** llamando a `api-clientes` (`GET /clientes/:id`).
   - Si no existe → 404 propagado.
   - Si está inactivo → 400 ("cliente inactivo").
2. **Crea la cuenta** llamando a `api-cuentas` (`POST /cuentas`).
3. **Cierra la auditoría** como exitosa en MongoDB.

Si la auditoría falla después de crear la cuenta, ejecuta **compensación**: borra la cuenta recién creada. Es el patrón de saga básico.

## Auditoría

Toda ejecución queda registrada en Mongo, colección `auditoria_alta_cuenta`, con:
- `requestId` (UUID generado por el orquestador)
- `clienteId`, `payload`, `resultado`
- `estado`: `iniciada | exitosa | fallida | compensada`
- `pasos[]`: lista de hitos alcanzados

Consultable en: `GET /v1/alta-cuenta/auditoria` (últimas 50).

## Setup

Requisitos: `api-clientes` (:3001), `api-cuentas` (:3002), Mongo (:27017) corriendo.

```bash
cp .env.example .env
npm install
npm run start:dev
```

Swagger en http://localhost:3010/docs.

## Prueba rápida

```bash
# Sacar un clienteId válido
CLIENTE_ID=$(curl -s "http://localhost:3001/v1/clientes?q=20111222" | jq -r '.data.items[0].id')

# Orquestar un alta
curl -s -X POST http://localhost:3010/v1/alta-cuenta \
  -H "Content-Type: application/json" \
  -d "{\"clienteId\":\"$CLIENTE_ID\",\"tipo\":\"caja_ahorro\",\"moneda\":\"ARS\",\"saldoInicial\":5000}" | jq

# Ver la auditoría
curl -s http://localhost:3010/v1/alta-cuenta/auditoria | jq '.data[0]'
```
