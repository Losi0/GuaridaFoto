// @ts-check
import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';

export default defineConfig({
  // Cambiar por el dominio real cuando esté comprado (se usa para SEO y el sitemap)
  site: 'https://guaridafotografia.netlify.app',
  adapter: netlify({
    // No usamos Edge Functions; su emulación local requiere Deno y falla sin él
    devFeatures: { edgeFunctions: false, images: true, environmentVariables: false },
  }),
});
