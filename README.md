# Tallone Bank

Aplicacion bancaria completa construida como **plataforma de aprendizaje** de multiples tecnologias empresariales. Implementa una arquitectura **MASA (Multi-layer Application Service Architecture)** de 6 capas, con microservicios, mensajeria asincrona, API Gateway y dos frontends.

El objetivo no es produccion real, sino tener una arquitectura realista de banco donde cada nueva funcionalidad sea una excusa para probar una tecnologia distinta.

## Tecnologias principales

| Capa | Tecnologia |
|------|------------|
| Frontend | React 18 + Vite + TypeScript + Tailwind CSS |
| API Gateway | Kong 3.6 (DB-less) |
| Orquestadores | NestJS 10 + Mongoose (MongoDB) |
| APIs de negocio | NestJS 10 + Prisma 5 (PostgreSQL) |
| Servicios canonicos | IBM ACE 12 + IBM MQ |
| Persistencia | PostgreSQL 16, MongoDB 7, Redis 7, IBM MQ |
| Autenticacion | JWT (api-auth) |
| Infraestructura | Docker Compose (todo local) |

## Arquitectura

```
Browser (React :5173)
   |
Kong (:8000)
   |-- /api/v1/clientes        ->  api-clientes (:3001)       ->  Postgres
   |-- /api/v1/cuentas         ->  api-cuentas  (:3002)       ->  Postgres
   |-- /api/v1/movimientos     ->  api-movimientos (:3003)    ->  Postgres
   |-- /api/v1/alta-cuenta     ->  orq-alta-cuenta (:3010)    ->  api-clientes + api-cuentas
   |                                                          ->  Mongo (auditoria)
   '-- /api/v1/transferencias  ->  orq-transferencias (:3011) ->  api-cuentas (validacion)
                                                              ->  MQ [TRANSF.REQUEST]
                                                              ->  ACE 12 (procesa transferencia)
                                                              ->  MQ [TRANSF.RESPONSE]
                                                              ->  Mongo (auditoria)
```

> Para el documento de arquitectura completo con diagramas de cada capa, ver [`ARCHITECTURE.md`](./ARCHITECTURE.md).

## Documentacion

| Documento | Descripcion |
|-----------|-------------|
| [`ARCHITECTURE.md`](./ARCHITECTURE.md) | Arquitectura completa del sistema (6 capas, diagramas, decisiones de diseno) |
| [`docs/contrato-mq-transferencias.md`](./docs/contrato-mq-transferencias.md) | Contrato de mensajeria MQ para el flujo de transferencias con ACE 12 |
| [`gateway/README.md`](./gateway/README.md) | Configuracion del API Gateway Kong |
| [`apis/api-clientes/README.md`](./apis/api-clientes/README.md) | API de Clientes |
| [`apis/api-cuentas/README.md`](./apis/api-cuentas/README.md) | API de Cuentas |
| [`orquestadores/orq-alta-cuenta/README.md`](./orquestadores/orq-alta-cuenta/README.md) | Orquestador de Alta de Cuenta (saga + compensacion) |
| [`frontend-web/README.md`](./frontend-web/README.md) | Frontend web (portal cliente) |
| [`frontend-admin/README.md`](./frontend-admin/README.md) | Frontend admin (backoffice) |

Cada API expone su documentacion Swagger en `/docs` (ej: `http://localhost:3001/docs`).

## Estructura del monorepo

```
BancoOnline/
├── docker-compose.yml          # Levanta todo el sistema (13 contenedores)
├── ARCHITECTURE.md             # Documento de arquitectura completo
├── infra/
│   ├── postgres/init.sql       # Schema inicial (clientes, cuentas, movimientos, usuarios, sesiones)
│   ├── mq/init.mqsc            # Colas y permisos IBM MQ
│   └── ace/                    # Configuracion ACE 12
├── gateway/
│   └── kong.yml                # Rutas del API Gateway
├── apis/
│   ├── api-auth/               # Autenticacion JWT (NestJS + Prisma)
│   ├── api-clientes/           # CRUD de clientes (NestJS + Prisma)
│   ├── api-cuentas/            # CRUD de cuentas (NestJS + Prisma)
│   └── api-movimientos/        # Consulta de movimientos (NestJS + Prisma)
├── orquestadores/
│   ├── orq-alta-cuenta/        # Alta de cuenta con saga (NestJS + Mongoose)
│   └── orq-transferencias/     # Transferencias via MQ (NestJS + Mongoose + ibmmq)
├── servicios-canonicos/
│   └── svc-transferencias-ace/ # Servicio ACE 12 para procesar transferencias
├── frontend-web/               # Portal cliente (React + Vite + Tailwind)
├── frontend-admin/             # Backoffice admin (React + Vite + Tailwind)
└── docs/                       # Documentacion adicional
```

Cada servicio es **autocontenido**: tiene su propio `package.json`, `tsconfig.json`, `Dockerfile` y `README.md`.

## Como bajarlo y probarlo

### Requisitos previos

- **Git**
- **Docker Desktop** corriendo (el proyecto completo corre en contenedores)

### 1. Clonar el repositorio

```bash
git clone https://github.com/marcelo-tallone/BancoOnline.git
cd BancoOnline
```

### 2. Levantar todo

```bash
docker compose up -d --build
```

Esto levanta **13 contenedores**: PostgreSQL, MongoDB, Redis, IBM MQ, ACE 12, Kong, 4 APIs, 2 orquestadores y el frontend web.

### 3. Usar la aplicacion

Abrir http://localhost:5173 en el navegador. La app redirige a `/clientes`.

### Comandos utiles

```bash
# Ver logs de un servicio especifico
docker compose logs -f orq-transferencias

# Parar todo (sin borrar datos)
docker compose stop

# Reset total (borra Postgres, Mongo, MQ y Redis)
docker compose down -v

# Rebuild despues de cambiar dependencias
docker compose up -d --build
```

### Hot reload

Los directorios `src/` de cada servicio estan montados como volumen. Al editar codigo, el cambio se refleja automaticamente (NestJS --watch / Vite HMR).

## Puertos

| Puerto | Servicio |
|--------|----------|
| 5173 | Frontend web (Vite) |
| 5432 | PostgreSQL |
| 27017 | MongoDB |
| 6379 | Redis |
| 1414 | IBM MQ (listener) |
| 9443 | IBM MQ (web console) |
| 7600 | ACE 12 (admin) |
| 7800 | ACE 12 (HTTP) |
| 8000 | Kong (proxy) |
| 8001 | Kong (admin API) |
| 3001 | api-clientes |
| 3002 | api-cuentas |
| 3003 | api-movimientos |
| 3004 | api-auth |
| 3010 | orq-alta-cuenta |
| 3011 | orq-transferencias |

## Endpoints utiles

| URL | Descripcion |
|-----|-------------|
| http://localhost:5173 | Frontend web |
| http://localhost:5173/transferencias | Pantalla de transferencias |
| http://localhost:8000/api/v1/clientes | API Clientes via gateway |
| http://localhost:8000/api/v1/cuentas | API Cuentas via gateway |
| http://localhost:8000/api/v1/movimientos | API Movimientos via gateway |
| http://localhost:8000/api/v1/transferencias | Orquestador transferencias (POST) |
| http://localhost:3001/docs | Swagger api-clientes |
| http://localhost:3002/docs | Swagger api-cuentas |
| http://localhost:3003/docs | Swagger api-movimientos |
| http://localhost:3011/docs | Swagger orq-transferencias |
| https://localhost:9443/ibmmq/console | MQ Web Console (admin / banco) |

## Estado actual

Fase 3 en progreso. Flujo end-to-end funcionando con transferencias via IBM MQ + ACE 12.

**Pendiente:**
- Completar message flow en ACE 12 Toolkit (leer de TRANSF.REQUEST, procesar en Postgres, responder en TRANSF.RESPONSE)
- Tests y CI/CD
