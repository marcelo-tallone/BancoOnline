# gateway — Kong

Tallone Bank — Capa 2 (API Gateway). Kong OSS en modo DB-less, configurado vía `kong.yml`.

## Puertos

| Puerto | Propósito |
|--------|-----------|
| 8000   | Proxy (entrada de tráfico de clientes) |
| 8001   | Admin API (lectura de estado, útil para debugging) |

## Cómo se levanta

Desde la raíz de `Tallone Bank/`:

```bash
docker compose up -d kong
```

Kong lee `gateway/kong.yml` al arrancar (montado como read-only dentro del contenedor).

## Cómo se prueba

Con `api-clientes` corriendo en el host (`npm run start:dev`):

```bash
# Directo a la API (bypass del gateway, puerto 3001)
curl -s http://localhost:3001/v1/clientes | jq

# A través de Kong (puerto 8000)
curl -s http://localhost:8000/api/v1/clientes | jq
```

Ambas llamadas deben devolver lo mismo. La diferencia: la que pasa por Kong
tendrá un header `X-Request-Id` en la respuesta (generado por el plugin
`correlation-id`) y estará sujeta a rate limiting (120 req/min por IP).

## Rutas configuradas

| Ruta pública | Upstream |
|--------------|----------|
| `/api/v1/clientes(/*)` | `http://host.docker.internal:3001/v1/clientes(/*)` |

## Plugins activos (globales)

- **cors** — permite `http://localhost:5173` (React dev) y `:3000`
- **rate-limiting** — 120 req/min por IP
- **correlation-id** — inyecta `X-Request-Id` si no viene del cliente

## Inspeccionar el estado del gateway

```bash
curl -s http://localhost:8001/ | jq           # info general
curl -s http://localhost:8001/services | jq   # servicios cargados
curl -s http://localhost:8001/routes | jq     # rutas cargadas
curl -s http://localhost:8001/plugins | jq    # plugins activos
```

## Cambiar la config

1. Editá `gateway/kong.yml`.
2. `docker compose restart kong` (toma el archivo nuevo).

## TODO — cuando dockericemos la API

Cambiar `url: http://host.docker.internal:3001/...` por
`url: http://api-clientes:3001/...` y conectar Kong y la API a la misma
red de Docker Compose.
