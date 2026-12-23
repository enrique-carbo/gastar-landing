# Gastar Landing

Landing page de Gastar, construida con React, Vite y Tailwind CSS.

## Requisitos

- Node.js 22+
- pnpm 12+

## Comandos

| Comando | Descripción |
| --- | --- |
| `pnpm install` | Instala las dependencias (usa `pnpm-lock.yaml`). |
| `pnpm dev` | Inicia el servidor de desarrollo en `http://localhost:3000`. |
| `pnpm build` | Genera la versión de producción en `dist/`. |
| `pnpm preview` | Sirve localmente el build de producción. |
| `pnpm lint` | Comprueba los tipos con TypeScript. |
| `pnpm clean` | Elimina `dist/` y `node_modules/`. |

Para reinstalar desde cero: `pnpm clean && pnpm install`.

## Marca

La identidad de marca (manual, logo y variantes) vive en `docs/marca/`. Los tokens de color y tipografía de la landing están en `src/index.css` y siguen esa paleta. Los recursos públicos (`logo-light.svg`, `logo-dark.svg` y `og-image.jpg`) están en `public/assets/brand/`.
