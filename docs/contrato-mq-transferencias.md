# Contrato MQ — Transferencias (Fase 3)

## Flujo

```
orq-transferencias (NestJS)
    │
    ├── PUT → TRANSF.REQUEST  (JSON, con CorrelId)
    │
    │   ACE 12 (message flow)
    │       ├── MQInput: TRANSF.REQUEST
    │       ├── Lógica: debitar origen, acreditar destino, registrar movimientos
    │       └── MQOutput: TRANSF.RESPONSE (mismo CorrelId)
    │
    └── GET ← TRANSF.RESPONSE (match por CorrelId, timeout 30s)
```

## Cola: TRANSF.REQUEST

**Queue Manager:** QM1  
**Canal:** DEV.APP.SVRCONN  
**Formato:** JSON (UTF-8)

### Mensaje (request)

```json
{
  "requestId": "411cc310-a30f-4df2-98a0-ec381e3de41d",
  "cuentaOrigenId": "9f0bce54-ffd0-4d84-b7b5-cedcf2ea14d5",
  "cuentaDestinoId": "3a1b2c3d-4e5f-6a7b-8c9d-0e1f2a3b4c5d",
  "cuentaOrigen": "000-0001",
  "cuentaDestino": "000-0004",
  "monto": 500.00,
  "moneda": "ARS",
  "descripcion": "Transferencia entre cuentas",
  "timestamp": "2026-04-20T19:00:00.000Z"
}
```

### Headers MQ del request

| Header | Valor |
|--------|-------|
| `Format` | `MQSTR` (MQFMT_STRING) |
| `CorrelId` | UUID del requestId (hex, 24 bytes) |
| `ReplyToQ` | `TRANSF.RESPONSE` |
| `MsgType` | `MQMT_REQUEST` |

---

## Cola: TRANSF.RESPONSE

### Mensaje (response exitosa)

```json
{
  "requestId": "411cc310-a30f-4df2-98a0-ec381e3de41d",
  "status": "OK",
  "cuentaOrigen": "000-0001",
  "cuentaDestino": "000-0004",
  "monto": 500.00,
  "moneda": "ARS",
  "saldoOrigenResultante": 149500.50,
  "saldoDestinoResultante": 45700.10,
  "movimientoDebitoId": "uuid-del-movimiento-debito",
  "movimientoCreditoId": "uuid-del-movimiento-credito",
  "timestamp": "2026-04-20T19:00:01.000Z"
}
```

### Mensaje (response con error)

```json
{
  "requestId": "411cc310-a30f-4df2-98a0-ec381e3de41d",
  "status": "ERROR",
  "error": "Saldo insuficiente en cuenta origen",
  "timestamp": "2026-04-20T19:00:01.000Z"
}
```

### Headers MQ del response

| Header | Valor |
|--------|-------|
| `Format` | `MQSTR` |
| `CorrelId` | **Mismo** CorrelId que el request (el orquestador hace GET con match) |
| `MsgType` | `MQMT_REPLY` |

---

## Lo que debe hacer el flujo ACE 12

1. **MQInput** node: leer de `TRANSF.REQUEST`
2. **Parsear** el JSON del body
3. **Conectar a Postgres** (`bancoonline` en `host.docker.internal:5432`, user `banco`, password `banco`)
4. **Dentro de una transacción SQL:**
   - Verificar saldo de cuenta origen (`SELECT saldo FROM cuentas WHERE id = :cuentaOrigenId FOR UPDATE`)
   - Si saldo < monto → responder con error
   - `UPDATE cuentas SET saldo = saldo - :monto WHERE id = :cuentaOrigenId`
   - `UPDATE cuentas SET saldo = saldo + :monto WHERE id = :cuentaDestinoId`
   - `INSERT INTO movimientos (cuenta_id, tipo, monto, moneda, referencia_id, descripcion, cuenta_contraparte) VALUES (:cuentaOrigenId, 'debito', :monto, :moneda, :requestId, :descripcion, :cuentaDestino)`
   - `INSERT INTO movimientos (cuenta_id, tipo, monto, moneda, referencia_id, descripcion, cuenta_contraparte) VALUES (:cuentaDestinoId, 'credito', :monto, :moneda, :requestId, :descripcion, :cuentaOrigen)`
5. **Commit** la transacción
6. **MQOutput** node: escribir el JSON de respuesta en `TRANSF.RESPONSE` con el mismo CorrelId

### Conexión ODBC a Postgres desde ACE

El servicio ACE en Docker tiene montado `/opt/odbc` desde `infra/ace/odbc/`. Ahí se configura:
- `odbc.ini` con el DSN `BANCOONLINE_PG`
- `odbcinst.ini` con el driver PostgreSQL

**Si corrés ACE local** (Opción A), configurá el ODBC en tu Mac apuntando a `localhost:5432`.

### Datos de prueba para verificar

| Cuenta | Cliente | Moneda | Saldo |
|--------|---------|--------|-------|
| 000-0001 | Marcelo Tallone | ARS | 150.000,50 |
| 000-0004 | Ana Garcia | ARS | 45.200,10 |
| 000-0005 | Lucia Fernandez | ARS | 987.500,00 |
| 000-0019 | Marcelo Tallone | USD | 1.000,00 |

Ejemplo: transferir $500 ARS de 000-0001 a 000-0004.
- Saldo origen resultante: 149.500,50
- Saldo destino resultante: 45.700,10
