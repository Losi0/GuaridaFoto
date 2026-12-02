export type Categoria = 'perros' | 'gatos' | 'caballos' | 'otros';

export interface Foto {
  src: string;
  /** URL para pantallas grandes (lightbox). Si no hay, se usa src. */
  srcGrande?: string;
  /** Versiones en varios tamaños para que el navegador elija la adecuada. */
  srcset?: string;
  alt: string;
  titulo?: string;
  categoria: Categoria;
  ancho: number;
  alto: number;
}

export interface Servicio {
  titulo: string;
  descripcion: string;
  incluye: string[];
  precio?: string;
}

export interface Contenido {
  hero: { titulo: string; subtitulo: string; imagen: Foto };
  sobreMi: { titulo: string; parrafos: string[]; imagen: Foto };
  fotos: Foto[];
  serviciosTexto: { titulo: string; parrafos: string[] };
  servicios: Servicio[];
  preguntas: { pregunta: string; respuesta: string[] }[];
  contacto: { email?: string; telefono?: string; whatsapp?: string; instagram?: string; zona?: string };
}

export const CATEGORIAS: Record<Categoria, string> = {
  perros: 'Perros',
  gatos: 'Gatos',
  caballos: 'Caballos',
  otros: 'Otros',
};
