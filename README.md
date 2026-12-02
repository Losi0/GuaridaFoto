# Guarida Fotografía

Sitio web para un fotógrafo de animales de Montevideo: una página pensada para mostrar su trabajo y que la gente lo contacte. El fotógrafo administra las fotos, los textos, los precios y las preguntas frecuentes desde su propio panel, sin tocar código.

> 🌐 Sitio publicado: **[guaridafotografia.netlify.app](https://guaridafotografia.netlify.app)**

## Funcionalidades

- **Página única con secciones:** portada, Sobre mí, Portfolio, Sesiones (packs con precios), Preguntas frecuentes y Contacto.
- **Panel de administración** con [Sanity](https://www.sanity.io): el cliente sube fotos, las ordena arrastrándolas y edita textos y precios.
- **Formulario de contacto** que envía un email al fotógrafo con [Resend](https://resend.com). Incluye validación en el navegador y en el servidor, y un campo trampa contra bots.
- **Galería tipo mosaico** que respeta el formato de cada foto, con visor a pantalla completa y navegación con flechas.
- **Contacto directo:** botón flotante de WhatsApp con mensaje precargado y enlace a Instagram.
- **Diseño adaptable** a celular, tablet y computadora.
- **Imágenes optimizadas:** se sirven en WebP y en el tamaño justo para cada pantalla.
- **SEO:** metadatos, vista previa al compartir en redes y datos estructurados para que Google muestre las preguntas frecuentes.
- **Detalle:** el ícono de la pestaña cambia cuando el visitante se va a otra pestaña.

## Tecnologías

| Parte | Herramienta |
|---|---|
| Sitio | [Astro](https://astro.build) + TypeScript, CSS sin frameworks |
| Contenido | [Sanity](https://www.sanity.io) (Studio personalizado en español) |
| Emails | [Resend](https://resend.com) |
| Hosting | [Netlify](https://www.netlify.com) (sitio estático + función para el formulario) |

## Cómo funciona

```
Panel de Sanity  ──(el cliente publica)──►  Netlify recompila el sitio  ──►  Web actualizada
                                                                              │
Visitante completa el formulario ──► función de Netlify ──► Resend ──► email al fotógrafo
```

El sitio se genera como HTML estático (rápido y bueno para SEO). Solo el envío del formulario corre en el servidor, para que la clave de Resend nunca llegue al navegador.

## Estructura

```
src/
├── pages/index.astro        Página principal
├── pages/api/contacto.ts    Recibe el formulario y envía el email
├── components/              Secciones de la página
├── lib/contenido.ts         Lee el contenido de Sanity (con respaldo local)
├── data/textos.ts           Textos de respaldo
└── styles/global.css        Paleta y estilos base
studio/                      Panel de Sanity (esquemas y configuración)
```

## Uso local

Requiere Node 22.23 o superior.

```bash
npm install
cp .env.example .env     # completar los valores
npm run dev              # http://localhost:4321
```

Panel de Sanity en local:

```bash
cd studio
npm install
npm run dev              # http://localhost:3333
```

### Variables de entorno

| Variable | Para qué |
|---|---|
| `SANITY_PROJECT_ID`, `SANITY_DATASET` | Proyecto de Sanity del que se lee el contenido. Sin ellas, el sitio usa textos y fotos de ejemplo. |
| `RESEND_API_KEY` | Clave para enviar emails. **Secreta: nunca se sube al repositorio.** |
| `CONTACT_TO_EMAIL` | Email que recibe las consultas. |
| `CONTACT_FROM_EMAIL` | Remitente (opcional; requiere un dominio verificado en Resend). |

Sin `RESEND_API_KEY`, en local el formulario no envía nada: muestra el mensaje en la terminal.

## Derechos

El **código** de este repositorio es de mi autoría y se comparte como muestra de trabajo.

Las **fotografías, textos y la marca "Guarida Fotografía"** pertenecen a su titular y se incluyen con su permiso. **No pueden reutilizarse sin autorización.**
