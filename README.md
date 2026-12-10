# ARC · Sitio web

Sitio institucional de una sola página (React Router en modo estático + Vite + Tailwind).
**Sin backend, sin base de datos y sin variables de entorno.** Se compila a HTML/JS/CSS y se aloja en Cloudflare Pages.

## Requisitos
- Node.js 22 o superior (ver `.nvmrc`)

## Comandos
```sh
npm install        # instalar dependencias
npm run dev        # desarrollo en http://localhost:3000
npm run build      # compilar a build/client (esto es lo que se publica)
npm run preview    # servir build/client localmente
npm run typecheck  # verificar tipos
```

## Estructura
```
src/
  routes/home.tsx            # página única y su SEO (title, description, JSON-LD)
  components/home/*.tsx      # secciones: hero, about, services, routes-and-rates, impact, contact
  components/site-*.tsx      # header y footer
  lib/site.ts                # dominio público (SITE_URL), usado en canonical y og:url
  lib/seo.ts                 # genera las etiquetas meta
  index.css                  # sistema de diseño
public/
  favicon.ico, robots.txt, sitemap.xml
```

## Cambios habituales
- **Textos y secciones:** editar el archivo de la sección en `src/components/home/`.
- **SEO de la página:** `src/routes/home.tsx` (función `meta`).
- **Cambiar de dominio:** actualizar `src/lib/site.ts`, `public/robots.txt` y `public/sitemap.xml`.
- **Imágenes y PDFs:** hoy se cargan desde `https://yey10.github.io/ARC/...`. Si ese repositorio cambia o se elimina, el sitio pierde esos recursos.
- **Formulario de contacto:** está deshabilitado a propósito (no hay receptor configurado). Para activarlo hay que elegir un servicio de envío y reemplazar el bloque `<form>` en `src/components/home/contact.tsx`.

## Despliegue en Cloudflare Pages (conectado a GitHub)
| Ajuste | Valor |
|---|---|
| Rama de producción | `main` |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `build/client` |
| Root directory | `/` (raíz del repositorio) |
| Variable `NODE_VERSION` | `22` |

Cada push a `main` genera un despliegue automático.

## Seguridad
Este proyecto no usa secretos. No subas archivos `.env` ni respaldos del sitio anterior (`.gitignore` los excluye).
"# recuperadoresarc" 
