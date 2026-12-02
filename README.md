# Fotos Guarida

Sitio web de fotografía de animales. Hecho con [Astro](https://astro.build), con publicación en Netlify.

## Uso local

Requiere Node 22.23 o superior.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera el sitio en dist/
```

## Estructura

- `src/pages/index.astro`: la página (una sola, con secciones).
- `src/components/`: Header, Hero, Sobre mí, Portfolio (filtros y lightbox), Servicios, Contacto y Footer.
- `src/pages/api/contacto.ts`: recibe el formulario y envía el email con Resend.
- `src/lib/contenido.ts`: trae el contenido de Sanity; sin Sanity configurado usa `src/data/ejemplo.ts`.
- `src/styles/global.css`: paleta (marrones, beige, blanco y verde seco) y estilos base.

## Variables de entorno

Copiar `.env.example` como `.env` y completar los valores. El archivo `.env` nunca se sube a git.
En Netlify, las variables se cargan en *Site configuration → Environment variables*.

Sin `RESEND_API_KEY`, en local el formulario no envía el email: muestra el contenido en la terminal.
