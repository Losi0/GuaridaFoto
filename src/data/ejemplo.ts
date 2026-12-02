// Contenido de ejemplo: se usa mientras Sanity no esté configurado.
// Cuando el cliente cargue sus fotos y textos en el panel, esto deja de usarse.
import { getImage } from 'astro:assets';
import type { Contenido, Foto } from '../lib/types';
import { textos } from './textos';
import fotoSantiOriginal from '../assets/sobre-mi.jpeg';

// La foto original pesa ~3 MB: Astro genera versiones livianas en WebP
const fotoSanti = await getImage({
  src: fotoSantiOriginal,
  width: 1000,
  widths: [400, 700, 1000],
  sizes: '(max-width: 800px) 90vw, 480px',
  format: 'webp',
  quality: 80,
});

const f = (nombre: string, categoria: Foto['categoria'], alt: string, ancho = 800, alto = 1000): Foto => ({
  src: `/ejemplos/${nombre}.svg`,
  alt,
  categoria,
  ancho,
  alto,
});

export const contenidoEjemplo: Contenido = {
  hero: {
    titulo: textos.heroTitulo,
    subtitulo: textos.heroSubtitulo,
    imagen: f('hero', 'perros', 'Perro mirando a cámara al atardecer', 1600, 1000),
  },
  sobreMi: {
    titulo: textos.sobreMiTitulo,
    parrafos: textos.sobreMiParrafos,
    imagen: {
      src: fotoSanti.src,
      srcset: fotoSanti.srcSet.attribute,
      alt: 'Santi, fotógrafo de animales de Fotos Guarida, sonriendo',
      categoria: 'otros',
      ancho: fotoSantiOriginal.width,
      alto: fotoSantiOriginal.height,
    },
  },
  fotos: [
    f('perro-1', 'perros', 'Retrato de perro en el parque'),
    f('gato-1', 'gatos', 'Gato descansando junto a la ventana', 800, 600),
    f('caballo-1', 'caballos', 'Caballo en el campo'),
    f('perro-2', 'perros', 'Perro corriendo en la playa', 800, 600),
    f('gato-2', 'gatos', 'Gato atigrado mirando a cámara', 800, 800),
    f('perro-3', 'perros', 'Cachorro durmiendo'),
    f('otro-1', 'otros', 'Conejo entre el pasto', 800, 600),
    f('caballo-2', 'caballos', 'Dos caballos al atardecer', 800, 600),
    f('gato-3', 'gatos', 'Gato negro en blanco y negro'),
  ],
  serviciosTexto: textos.serviciosTexto,
  servicios: textos.servicios,
  preguntas: textos.preguntas,
  contacto: textos.contacto,
};
