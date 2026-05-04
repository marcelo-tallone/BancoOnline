# Tallone Bank — Documento de Arquitectura

> **Propósito de este documento:** servir como fuente de verdad de la arquitectura del proyecto Tallone Bank. Cualquier desarrollador (o futura sesión de Claude Code) que lea este archivo debe poder entender el sistema completo y desarrollar nuevas funcionalidades sin contexto adicional.

---

## 1. Visión general

Tallone Bank es una aplicación bancaria construida como **plataforma de aprendizaje** para experimentar con múltiples tecnologías. El objetivo no es producción real, sino tener una arquitectura realista de banco donde cada nueva funcionalidad sea una excusa para probar una tecnología distinta.

### Objetivos

- Practicar arquitectura **MASA** (Multi-layer Application Service Architecture) de capas separadas
- Priorizar el aprendizaje de **IBM ACE 12** y **Node.js con NestJS**
- Empezar con un MVP mínimo y crecer incrementalmente
- Todo corre **localmente** en Docker, sin costos de cloud
- Documentación viva: cada cambio importante de arquitectura se refleja en este archivo

### Filosofía de diseño

- **Separación clara de responsabilidades** — cada capa tiene un rol bien definido
- **Stateless donde sea posible** — el estado vive en las bases de datos, no en los servicios
- **Mensajería asíncrona para integración** — usar MQ donde tenga sentido (transferencias, notificaciones)
- **APIs REST entre capas** — JSON sobre HTTP, contratos claros
- **Versionado de APIs** — `/v1/`, `/v2/` desde el día uno

---

## 2. Arquitectura de capas

```
┌─────────────────────────────────────────────────────────────────┐
│                      CAPA 1 — FRONTENDS                         │
│                                                                 │
│    ┌──────────────┐              ┌──────────────┐               │
│    │  React SPA   │              │   iOS App    │               │
│    │  (Vite + TS) │              │  (SwiftUI)   │               │
│    └──────┬───────┘              └──────┬───────┘               │
└───────────┼────────────────────────────┼────────────────────────┘
            │           HTTPS            │
┌───────────▼────────────────────────────▼────────────────────────┐
│                   CAPA 2 — API GATEWAY                          │
│                                                                 │
│                    ┌──────────────┐                             │
│                    │     Kong     │                             │
│                    │  (OSS)       │                             │
│                    │              │                             │
│                    │ - Routing    │                             │
│                    │ - Auth (JWT) │                             │
│                    │ - Rate limit │                             │
│                    │ - Logging    │                             │
│                    └──────┬───────┘                             │
└───────────────────────────┼─────────────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────────────┐
│              CAPA 3 — ORQUESTADORES (NestJS)                    │
│                                                                 │
│  ┌────────────┐  ┌────────────┐  ┌─────────────┐                │
│  │ Orq.       │  │ Orq.       │  │ Orq.        │                │
│  │ Cuentas    │  │ Transfer.  │  │ Pagos       │  ...           │
│  └─────┬──────┘  └─────┬──────┘  └──────┬──────┘                │
│                                                                 │
│  Coordinan llamadas a múltiples APIs de negocio                 │
│  Manejan la lógica de orquestación (no de negocio puro)         │
└────────┼───────────────┼────────────────┼───────────────────────┘
         │               │                │
┌────────▼───────────────▼────────────────▼───────────────────────┐
│                   CAPA 4 — APIs (NestJS)                        │
│                                                                 │
│  ┌────────────┐  ┌────────────┐  ┌─────────────┐                │
│  │ API        │  │ API        │  │ API         │                │
│  │ Clientes   │  │ Cuentas    │  │ Movimientos │  ...           │
│  └─────┬──────┘  └─────┬──────┘  └──────┬──────┘                │
│                                                                 │
│  APIs de negocio. Exponen entidades y operaciones específicas.  │
│  Validan, transforman, y delegan al servicio canónico.          │
└────────┼───────────────┼────────────────┼───────────────────────┘
         │               │                │
┌────────▼───────────────▼────────────────▼───────────────────────┐
│            CAPA 5 — SERVICIOS CANÓNICOS / ACE 12                │
│                                                                 │
│  ┌────────────┐  ┌────────────┐  ┌─────────────┐                │
│  │ Svc        │  │ Svc        │  │ Svc         │                │
│  │ Clientes   │  │ Cuentas    │  │ Transacc.   │  ...           │
│  │ (ACE 12)   │  │ (ACE 12)   │  │ (NestJS)    │                │
│  └─────┬──────┘  └─────┬──────┘  └──────┬──────┘                │
│                                                                 │
│  Lógica de negocio canónica. Acceso a datos. Single source      │
│  of truth para cada entidad.                                    │
└────────┼───────────────┼────────────────┼───────────────────────┘
         │               │                │
┌────────▼───────────────▼────────────────▼───────────────────────┐
│                  CAPA 6 — BACKENDS                              │
│                                                                 │
│  ┌──────────┐ ┌──────────┐ ┌───────┐ ┌──────┐ ┌─────────┐       │
│  │PostgreSQL│ │ MongoDB  │ │ Redis │ │ IBM  │ │ Progs   │       │
│  │(cuentas, │ │(docs,    │ │(cache,│ │ MQ   │ │ via MQ  │       │
│  │ clientes)│ │ logs)    │ │sesión)│ │      │ │ o WS    │       │
│  └──────────┘ └──────────┘ └───────┘ └──────┘ └─────────┘       │
└─────────────────────────────────────────────────────────────────┘
```

### Detalle de cada capa

#### Capa 1 — Frontends

**React SPA (Web)**
- Framework: **React 18 + Vite + TypeScript**
- Estado: **Zustand** o **Redux Toolkit** (a definir en Fase 1)
- Estilos: **TailwindCSS**
- HTTP: **Axios** con interceptores para JWT
- Routing: **React Router v6**
- Solo consume APIs vía el Gateway. No habla directo con servicios internos.

**iOS App**
- Framework: **SwiftUI nativo** (iOS 16+)
- HTTP: **URLSession** + **async/await**
- Persistencia local: **UserDefaults** (tokens) + **CoreData** si hace falta cache local
- Consume las **mismas APIs REST** que la web vía el Gateway.

#### Capa 2 — API Gateway

**Kong OSS** corriendo en Docker.

Responsabilidades:
- **Routing** — mapea rutas públicas a servicios internos
- **Autenticación** — valida JWT antes de pasar al backend
- **Rate limiting** — protege contra abuso
- **CORS** — habilita el acceso desde el frontend web
- **Logging centralizado** — todas las requests pasan por acá
- **Transformaciones** — agrega/quita headers, normaliza respuestas

Ejemplo de mapeo:
```
POST /api/v1/transferencias  →  http://orq-transferencias:3000/transfer
GET  /api/v1/cuentas/:id      →  http://api-cuentas:3001/accounts/:id
```

#### Capa 3 — Orquestadores (NestJS)

Microservicios que **coordinan operaciones complejas** que tocan múltiples APIs de negocio.

Características:
- Implementados en **NestJS + TypeScript**
- Stateless
- No tienen base de datos propia (salvo logs/auditoría)
- Manejan **transacciones distribuidas** (compensación, sagas si hace falta)
- Reintentos, circuit breaker, timeouts

Ejemplo: el orquestador de **transferencias** llama a:
1. API Clientes (validar origen)
2. API Cuentas (validar saldo)
3. API Cuentas (debitar origen)
4. API Cuentas (acreditar destino)
5. API Movimientos (registrar la operación)
6. Si algo falla, ejecuta los pasos de compensación

#### Capa 4 — APIs de negocio (NestJS)

APIs **CRUD-ish** sobre entidades del dominio. Una API por agregado.

Características:
- NestJS + TypeScript
- Validan entrada (DTOs con `class-validator`)
- Mapean entre el modelo público y el modelo canónico
- **No** tienen lógica de orquestación
- **No** acceden directamente a la base — siempre van por el servicio canónico

Ejemplos:
- API Clientes — `/clients`
- API Cuentas — `/accounts`
- API Movimientos — `/movements`
- API Tarjetas — `/cards`
- API Pagos — `/payments`

#### Capa 5 — Servicios canónicos

Acá vive la **lógica de negocio real** y el acceso a datos.

Tecnologías mezcladas:
- **IBM ACE 12** para servicios que se beneficien de integración con MQ, transformaciones complejas, o conexión a sistemas legacy
- **NestJS** para servicios donde NestJS sea más rápido de desarrollar

Características:
- Single source of truth para cada entidad
- Acceden a las bases de datos
- Exponen interfaces (REST o MQ) consumibles por la capa de APIs
- Implementan reglas de negocio profundas

#### Capa 6 — Backends

Persistencia y sistemas externos.

| Backend | Uso | Por qué |
|---------|-----|---------|
| **PostgreSQL** | Clientes, cuentas, movimientos, transacciones | Relacional, ACID, perfecto para datos financieros |
| **MongoDB** | Logs de auditoría, documentos, configuraciones | Schemaless, ideal para logs estructurados |
| **Redis** | Cache de saldos, sesiones, tokens, rate limiting | In-memory, ultra rápido |
| **IBM MQ (Developer Edition)** | Integración asíncrona, eventos | Permite usar ACE 12 nativamente |
| **Programas externos** | Simuladores de sistemas legacy | Para probar integraciones vía MQ o WS |

---

## 3. Stack tecnológico definitivo

| Capa | Tecnología | Versión sugerida | Justificación |
|------|-----------|------------------|---------------|
| Frontend Web | React + Vite + TypeScript | React 18, Vite 5 | Ecosistema maduro, dev rápido |
| Frontend iOS | SwiftUI nativo | iOS 16+ | Ya manejado por el equipo |
| API Gateway | Kong OSS | 3.x | Similar a IBM API Connect, gratis |
| Orquestadores | NestJS + TypeScript | NestJS 10+ | Prioridad de aprendizaje |
| APIs | NestJS + TypeScript | NestJS 10+ | Misma stack, módulos separados |
| Servicios canónicos | IBM ACE 12 + NestJS | ACE 12.0.x | Prioridad de aprendizaje |
| Base relacional | PostgreSQL | 16 | Estándar para datos financieros |
| Base documental | MongoDB | 7 | Logs y auditoría |
| Cache | Redis | 7 | Sesiones y cache |
| Mensajería | IBM MQ Developer | 9.3+ | Integración con ACE 12 |
| Infraestructura | Docker Compose | última | Todo local, gratis, reproducible |

---

## 4. Plan de implementación incremental

### Fase 1 — Esqueleto end-to-end

**Objetivo:** tener el flujo completo funcionando con la mínima funcionalidad posible.

Componentes:
- Docker Compose con: PostgreSQL + Kong + 1 API NestJS
- API Clientes (CRUD básico)
- React: pantalla de listado de clientes
- Flujo: React → Kong → API Clientes → PostgreSQL

Aprendizajes esperados:
- Setup de Docker Compose
- Kong básico (rutas)
- NestJS básico (módulos, controllers, servicios, TypeORM)
- React + Vite + Axios

### Fase 2 — Cuentas y primer orquestador

Componentes nuevos:
- Servicio canónico de Cuentas (decidir: ACE 12 o NestJS)
- API Cuentas (NestJS)
- Orquestador "Alta de cuenta" (NestJS) — llama a API Clientes + API Cuentas
- React: pantalla de cuentas del cliente
- MongoDB para logs de auditoría

Aprendizajes:
- Comunicación entre microservicios
- Patrones de orquestación
- MongoDB con NestJS

### Fase 3 — Transferencias y MQ

Componentes nuevos:
- IBM MQ en Docker
- Servicio canónico de Transferencias en ACE 12
- Flujo asíncrono: orquestador → MQ → ACE 12 → DB
- React: pantalla de transferencias
- Redis para cache de saldos

Aprendizajes:
- IBM ACE 12 con MQ
- Patrones asíncronos / eventual consistency
- Redis con NestJS

### Fase 4 — App iOS + Autenticación

Componentes nuevos:
- App iOS en SwiftUI
- Autenticación JWT en Kong
- Sesiones en Redis
- API de Auth (login, refresh, logout)

Aprendizajes:
- JWT en Kong
- SwiftUI consumiendo APIs REST
- Manejo de tokens en cliente móvil

### Fase 5+ — Expansión libre

Funcionalidades a agregar según la tecnología que se quiera probar:
- Pagos de servicios
- Préstamos
- Notificaciones push
- Reportes
- Tarjetas de crédito
- Inversiones

---

## 5. Cómo desarrollar una nueva funcionalidad

Esta es la guía paso a paso para que cualquier desarrollador pueda agregar una funcionalidad nueva sin romper la arquitectura.

### Paso 1 — Identificar las capas afectadas

Preguntas a responder:
1. ¿Necesita persistencia nueva? → Capa 6 (definir DB y schema)
2. ¿Es lógica de negocio nueva? → Capa 5 (servicio canónico)
3. ¿Expone una entidad nueva? → Capa 4 (API)
4. ¿Coordina varias APIs? → Capa 3 (orquestador)
5. ¿Necesita rutas nuevas en el gateway? → Capa 2 (Kong)
6. ¿Tiene UI? → Capa 1 (React, iOS o ambos)

### Paso 2 — Diseñar de afuera hacia adentro (o al revés)

**De afuera hacia adentro** (recomendado para empezar):
1. Mockear el endpoint en el gateway
2. Crear la pantalla en React con datos hardcodeados
3. Ir bajando: API → servicio canónico → DB

**De adentro hacia afuera** (para features más complejos):
1. Modelar los datos en la DB
2. Implementar el servicio canónico
3. Exponer la API
4. Conectar el orquestador si hace falta
5. Agregar la ruta en Kong
6. Implementar la UI

### Paso 3 — Convenciones de código

- **Nombres de servicios:** kebab-case (`api-clientes`, `orq-transferencias`)
- **Endpoints REST:** plural, kebab-case (`/clientes`, `/cuentas-corrientes`)
- **Versionado:** prefijo `/v1/` siempre
- **Respuestas:** JSON con estructura `{ data, error, meta }`
- **Errores:** códigos HTTP estándar + body con `{ code, message, details }`
- **Logs:** JSON estructurado, nivel INFO en prod, DEBUG en dev
- **Variables de entorno:** UPPER_SNAKE_CASE, `.env` por servicio

### Paso 4 — Tests mínimos

- **APIs y orquestadores:** tests unitarios de servicios + e2e del controller principal
- **Servicios canónicos:** tests unitarios de la lógica de negocio
- **React:** tests de componentes con Vitest + React Testing Library

### Paso 5 — Documentar

- Actualizar este `ARCHITECTURE.md` si hay cambios estructurales
- Agregar `README.md` por servicio con: descripción, cómo correr, variables de entorno, endpoints
- Documentar APIs con **OpenAPI / Swagger** (NestJS lo genera automático)

---

## 6. Estructura de carpetas del repositorio

```
Tallone Bank/
├── ARCHITECTURE.md              # Este documento
├── README.md                    # Quickstart del proyecto
├── docker-compose.yml           # Orquestación de todos los servicios
├── .env.example                 # Template de variables de entorno
│
├── frontend-web/                # Capa 1 — React
│   ├── src/
│   ├── package.json
│   └── README.md
│
├── frontend-ios/                # Capa 1 — iOS
│   ├── Tallone Bank.xcodeproj
│   └── README.md
│
├── gateway/                     # Capa 2 — Kong
│   ├── kong.yml                 # Config declarativa
│   └── README.md
│
├── orquestadores/               # Capa 3
│   ├── orq-cuentas/
│   ├── orq-transferencias/
│   └── orq-pagos/
│
├── apis/                        # Capa 4
│   ├── api-clientes/
│   ├── api-cuentas/
│   ├── api-movimientos/
│   └── api-auth/
│
├── servicios-canonicos/         # Capa 5
│   ├── svc-clientes-ace/        # ACE 12
│   ├── svc-cuentas-ace/         # ACE 12
│   └── svc-transacciones-nest/  # NestJS
│
├── infra/                       # Configuración de infra
│   ├── postgres/
│   │   └── init.sql
│   ├── mongo/
│   ├── redis/
│   └── mq/
│
└── docs/                        # Documentación adicional
    ├── api-contracts/           # OpenAPI specs
    ├── diagrams/                # Diagramas de secuencia, etc.
    └── runbooks/                # Cómo levantar, debuggear, etc.
```

---

## 7. Convenciones de comunicación entre capas

### Síncrono — REST/JSON

Usado entre capas 1↔2↔3↔4↔5.

**Formato de request:**
```json
{
  "data": { ... },
  "meta": { "requestId": "uuid", "timestamp": "ISO8601" }
}
```

**Formato de response (éxito):**
```json
{
  "data": { ... },
  "meta": { "requestId": "uuid", "timestamp": "ISO8601" }
}
```

**Formato de response (error):**
```json
{
  "error": {
    "code": "INSUFFICIENT_FUNDS",
    "message": "Saldo insuficiente para realizar la operación",
    "details": { "available": 100, "required": 500 }
  },
  "meta": { "requestId": "uuid", "timestamp": "ISO8601" }
}
```

### Asíncrono — IBM MQ

Usado entre capa 3/4 ↔ capa 5 cuando se requiere desacoplamiento (ej: transferencias, notificaciones).

**Convenciones:**
- Una cola por tipo de mensaje
- Mensajes en JSON
- Header `correlationId` para tracear
- Header `replyToQueue` si se espera respuesta
- Dead Letter Queue por cola

---

## 8. Seguridad

### Autenticación
- **JWT** emitido por la API de Auth
- Tokens de corta duración (15 min) + refresh tokens (7 días)
- Validación de JWT en Kong (no en cada microservicio)

### Autorización
- Roles básicos: `cliente`, `admin`, `operador`
- Permisos chequeados en la capa de APIs

### Datos sensibles
- Contraseñas: **bcrypt** (rounds 12)
- PII: encriptado en reposo (Postgres + pgcrypto)
- Logs: nunca loguear contraseñas, tokens, ni números completos de cuenta

### HTTPS
- En desarrollo local: HTTP es OK
- Para simular prod: usar **mkcert** y certificados locales en Kong

---

## 9. Decisiones arquitectónicas pendientes

Estas son cosas a definir en el momento que toque implementarlas:

- [ ] Estado en React: Zustand vs Redux Toolkit
- [ ] ORM en NestJS: TypeORM vs Prisma
- [ ] Schema migrations: cómo manejarlas (ej: `node-pg-migrate`)
- [ ] Service discovery: Kong nativo vs Consul
- [ ] Observabilidad: Prometheus + Grafana? OpenTelemetry?
- [ ] CI/CD: GitHub Actions desde Fase 2?
- [ ] Tests de integración: cómo correrlos sin levantar todo el stack

---

## 10. Glosario

- **MASA** — Multi-layer Application Service Architecture. Arquitectura de capas separadas con responsabilidades claras.
- **Orquestador** — Servicio que coordina llamadas a múltiples APIs de negocio para completar una operación compleja.
- **Servicio canónico** — Single source of truth para una entidad o dominio. Acceso autorizado a la base de datos.
- **API de negocio** — Capa de exposición pública de operaciones sobre entidades.
- **Saga** — Patrón de transacciones distribuidas con compensación.
- **DTO** — Data Transfer Object. Estructura de datos validada que se usa en los bordes del sistema.

---

## 11. Estado actual del proyecto

**Última actualización:** 2026-04-22

- [x] Arquitectura definida
- [x] Stack tecnológico elegido
- [x] Plan de fases definido
- [x] Documento de arquitectura en Google Docs
- [x] Fase 1 — Esqueleto end-to-end
    - [x] Capa 6: Postgres 16 en Docker + `init.sql` con `clientes`, `usuarios`, `sesiones`
    - [x] Capa 4/5 (fusionadas en Fase 1): `api-clientes` (NestJS 10 + Prisma 5) con CRUD, DTOs `class-validator`, Swagger en `/docs`, envelope `{data, meta}`
    - [x] Capa 2: Kong OSS 3.6 DB-less con ruta `/api/v1/clientes`, CORS, rate-limiting, correlation-id
    - [x] Capa 1: React 18 + Vite + TS + Tailwind + Axios; pantalla de listado con búsqueda y filtro
    - [x] Flujo end-to-end verificado: Browser :5173 → Kong :8000 → api-clientes :3001 → Postgres :5432
- [x] Fase 2 — Cuentas y primer orquestador
    - [x] Capa 6: tabla `cuentas` en Postgres + seeds (18 cuentas; incluye 1 cliente inactivo)
    - [x] Capa 6: MongoDB 7 en Docker para auditoría del orquestador
    - [x] Capa 4: `api-cuentas` (NestJS 10 + Prisma 5) con CRUD, generación automática de `numeroCuenta`, Swagger en `/docs`, envelope `{data, meta}`
    - [x] Capa 3: `orq-alta-cuenta` (NestJS 10 + Mongoose) — saga con compensación; clients HTTP a api-clientes/api-cuentas; auditoría en Mongo con estados `iniciada/exitosa/fallida/compensada`
    - [x] Capa 2: Kong con rutas `/api/v1/cuentas` y `/api/v1/alta-cuenta`
    - [x] Capa 1: React — detalle `/clientes/:id/cuentas` con listado y form de alta vía orquestador
    - [x] Fix de validación: reemplazo de `@Type(() => Boolean)` por `@Transform(toBool)` y remoción de `enableImplicitConversion` en `ValidationPipe` (Boolean("false") era truthy)
    - [x] Flujo de rechazo verificado con cliente inactivo (mensaje `BAD_REQUEST — El cliente está inactivo`)
- [x] Fase 3 — Transferencias y MQ
    - [x] Capa 6: IBM MQ Developer en Docker con colas `TRANSF.REQUEST`, `TRANSF.RESPONSE`, `TRANSF.DLQ`
    - [x] Capa 6: Redis 7 en Docker para cache de saldos de cuentas (TTL 30s, invalidación post-transferencia)
    - [x] Capa 5: Servicio canónico de Transferencias en IBM ACE 12 (`svc-transferencias-ace`) — flujo MQInput → Compute (ESQL + ODBC/PostgreSQL) → MQOutput
    - [x] Capa 4: `api-movimientos` (NestJS + Prisma) — consulta de movimientos bancarios
    - [x] Capa 3: `orq-transferencias` (NestJS) — orquesta validación de cuentas + envío a MQ + espera respuesta ACE + auditoría MongoDB
    - [x] Capa 2: Kong con ruta `/api/v1/transferencias`
    - [x] Capa 1: React — pantalla de transferencias con formulario y tabla de cuentas de referencia
    - [x] Flujo end-to-end verificado: React :5173 → Kong :8000 → orq-transferencias :3011 → MQ (QM1) → ACE 12 → PostgreSQL → MQ → orq-transferencias → React
- [x] Fase 4 — Autenticación (parcial, sin iOS)
    - [x] Capa 4: `api-auth` (NestJS + Prisma + @nestjs/jwt + bcryptjs) — login, refresh, logout, me
    - [x] Capa 6: Usuarios seed en PostgreSQL (mtallone/password123, admin/admin456 + 10 más)
    - [x] Capa 2: Kong JWT plugin (HS256) en todas las rutas protegidas; ruta `/api/v1/auth` pública
    - [x] Capa 1: React — LoginPage, AuthContext con auto-refresh, RequireAuth, Navbar con logout
    - [x] Flujo verificado: login → JWT → Kong valida → APIs responden; sin token → 401
    - [ ] Capa 1: App iOS en SwiftUI (pendiente)
- [ ] Fase 5+ — Expansión

---

## 12. Notas para futuras sesiones de Claude Code

> Si estás retomando este proyecto en una sesión nueva de Claude Code:
>
> 1. Leé este archivo completo antes de hacer cualquier sugerencia
> 2. El usuario es **Marcelo**, desarrollador IBM ACE 12 aprendiendo NestJS y React
> 3. Prioridad de aprendizaje: **ACE 12** y **NestJS**
> 4. Filosofía del proyecto: **incremental**, empezar mínimo y crecer
> 5. Todo corre en **Docker Compose local**, nada de cloud todavía
> 6. Antes de proponer cambios estructurales, consultá con el usuario
> 7. Al terminar una fase, actualizá la sección "Estado actual del proyecto"
> 8. Si hay un Google Doc creado, mantenelo sincronizado con este Markdown
