<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- docs:arquitectura -->

# AGENTS.md — 01-first-steps

Primeros pasos con Next.js: rutas, layouts y enlaces activos.

## Stack

- Next.js 16.2.6
- React 19.2.4
- TypeScript 5
- Tailwind CSS 4

## Comandos

Gestor de paquetes: `pnpm`.

| Comando | Ejecuta |
|---|---|
| `pnpm run dev` | `next dev` |
| `pnpm run build` | `next build` |
| `pnpm start` | `next start` |
| `pnpm run lint` | `eslint` |

## Docker

```bash
docker build -f DockerFile -t first-steps .
docker run -p 3000:3000 first-steps
```

## Estructura

| Ruta | Contenido |
|---|---|
| `app/(general)/` | about, contact, pricing con layout compartido |
| `app/` | Home y layout raíz |
| `components/` | navbar, active-link |
| `DockerFile` | Imagen multi-etapa (deps, build, runner) para producción |
| `Dockerfile.old` | Versión anterior de una sola etapa |
| `next.config.ts` | `output: 'standalone'`, requerido por la imagen |

## Arquitectura

- Route group `(general)` comparte navbar sin afectar la URL.
- Despliegue en Docker: build standalone de Next sobre `node:20-alpine`, ejecutado con `node server.js` en el puerto 3000.

## Convenciones

- App Router: carpetas = rutas (`page.tsx`, `layout.tsx`).
- Server Components por defecto; `"use client"` solo si hay estado/eventos.
- Tailwind 4.

Más detalle en [README.md](./README.md).
