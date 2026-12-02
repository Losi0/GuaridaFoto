import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { contenidoEjemplo } from '../data/ejemplo';
import type { Contenido, Foto } from './types';

// Limpia espacios y comillas que suelen colarse al copiar las variables en Netlify
const limpiarVariable = (valor?: string) => (valor ?? '').trim().replace(/^["']|["']$/g, '').trim();

const projectId = limpiarVariable(import.meta.env.SANITY_PROJECT_ID);
const dataset = limpiarVariable(import.meta.env.SANITY_DATASET) || 'production';

if (projectId && !/^[a-z0-9-]+$/.test(projectId)) {
  throw new Error(
    `La variable SANITY_PROJECT_ID tiene un valor inválido (${JSON.stringify(projectId)}). ` +
      'Debe ser solo el ID del proyecto, por ejemplo 4pl784sf, sin espacios ni otros caracteres.',
  );
}

/**
 * Devuelve el contenido del sitio. Si Sanity está configurado lo trae de ahí
 * (lo que carga el cliente en su panel); si no, usa el contenido de ejemplo.
 */
export async function obtenerContenido(): Promise<Contenido> {
  if (!projectId) return contenidoEjemplo;

  // useCdn: false -> siempre datos frescos. La consulta se hace al compilar el sitio, no por cada visita.
  const client = createClient({ projectId, dataset, apiVersion: '2025-01-01', useCdn: false });
  const builder = createImageUrlBuilder({ projectId, dataset });

  const aFoto = (img: any, categoria: Foto['categoria'] = 'otros'): Foto => ({
    src: builder.image(img).width(900).auto('format').url(),
    srcGrande: builder.image(img).width(2000).auto('format').url(),
    alt: img?.alt || '',
    titulo: img?.titulo,
    categoria: img?.categoria || categoria,
    ancho: img?.asset?.metadata?.dimensions?.width ?? 800,
    alto: img?.asset?.metadata?.dimensions?.height ?? 1000,
  });

  const imgFields = '..., asset->{_id, metadata{dimensions}}';
  const datos = await client.fetch(`{
    "config": *[_type == "configuracion"][0]{
      heroTitulo, heroSubtitulo, heroImagen{${imgFields}},
      sobreMiTitulo, sobreMiTexto, sobreMiImagen{${imgFields}},
      serviciosTitulo, serviciosTexto,
      email, telefono, whatsapp, instagram, zona
    },
    "fotos": *[_type == "foto"] | order(orderRank asc){
      titulo, categoria, "alt": imagen.alt, imagen{${imgFields}}
    },
    "servicios": *[_type == "servicio"] | order(orderRank asc){ titulo, descripcion, incluye, precio },
    "preguntas": *[_type == "pregunta"] | order(orderRank asc){ pregunta, respuesta }
  }`);

  const c = datos.config ?? {};
  const ej = contenidoEjemplo;
  return {
    hero: {
      titulo: c.heroTitulo || ej.hero.titulo,
      subtitulo: c.heroSubtitulo || ej.hero.subtitulo,
      imagen: c.heroImagen ? aFoto(c.heroImagen) : ej.hero.imagen,
    },
    sobreMi: {
      titulo: c.sobreMiTitulo || ej.sobreMi.titulo,
      parrafos: c.sobreMiTexto ? String(c.sobreMiTexto).split(/\n\s*\n/) : ej.sobreMi.parrafos,
      imagen: c.sobreMiImagen ? aFoto(c.sobreMiImagen) : ej.sobreMi.imagen,
    },
    fotos: datos.fotos?.length
      ? datos.fotos.map((d: any) => ({ ...aFoto(d.imagen, d.categoria), alt: d.alt || d.titulo || 'Fotografía de animales en Montevideo, Guarida Fotografía', titulo: d.titulo }))
      : ej.fotos,
    serviciosTexto: {
      titulo: c.serviciosTitulo || ej.serviciosTexto.titulo,
      parrafos: c.serviciosTexto ? String(c.serviciosTexto).split(/\n\s*\n/) : ej.serviciosTexto.parrafos,
    },
    servicios: datos.servicios?.length ? datos.servicios : ej.servicios,
    preguntas: datos.preguntas?.length
      ? datos.preguntas.map((p: any) => ({ pregunta: p.pregunta, respuesta: String(p.respuesta).split(/\n\s*\n/) }))
      : ej.preguntas,
    contacto: {
      email: c.email,
      telefono: c.telefono,
      whatsapp: c.whatsapp || ej.contacto.whatsapp,
      instagram: c.instagram || ej.contacto.instagram,
      zona: c.zona || ej.contacto.zona,
    },
  };
}
