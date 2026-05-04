# frontend-web

Tallone Bank — Capa 1 (Frontend Web). React 18 + Vite + TypeScript + TailwindCSS + Axios.

## Requisitos

- Node.js 20+
- Kong corriendo en `:8000` (sino, tocar `VITE_API_BASE_URL` para apuntar directo a `:3001/v1`).

## Setup

```bash
cp .env.example .env
npm install
npm run dev
```

Abrir http://localhost:5173 — redirige a `/clientes` y muestra el listado consumiendo `http://localhost:8000/api/v1/clientes` (vía Kong).

## Estructura

```
src/
├── main.tsx                 # bootstrap React + Router
├── index.css                # Tailwind
├── pages/
│   └── ClientesPage.tsx     # listado con búsqueda y filtro activo
├── lib/
│   ├── api.ts               # cliente Axios con interceptores
│   └── clientesApi.ts       # wrappers tipados de endpoints
└── types/
    └── cliente.ts           # tipos compartidos
```

## Convenciones

- El cliente Axios (`lib/api.ts`) **desenrolla automáticamente** el envelope `{ data, meta }` del backend, así los llamadores reciben el payload directo.
- El interceptor de request tiene un placeholder para inyectar JWT en Fase 4.
