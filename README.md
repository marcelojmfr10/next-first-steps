# 01-first-steps

Primeros pasos con Next.js: rutas, layouts y enlaces activos.

## Stack

- Next.js 16.2.6
- React 19.2.4
- TypeScript 5
- Tailwind CSS 4

## Arquitectura

- Route group `(general)` comparte navbar sin afectar la URL.
- Despliegue en Docker: build standalone de Next sobre `node:20-alpine`, ejecutado con `node server.js` en el puerto 3000.

### Estructura

| Ruta | Contenido |
|---|---|
| `app/(general)/` | about, contact, pricing con layout compartido |
| `app/` | Home y layout raíz |
| `components/` | navbar, active-link |
| `DockerFile` | Imagen multi-etapa (deps, build, runner) para producción |
| `Dockerfile.old` | Versión anterior de una sola etapa |
| `next.config.ts` | `output: 'standalone'`, requerido por la imagen |

## Puesta en marcha

```bash
pnpm install
pnpm run dev
```

## Scripts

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
