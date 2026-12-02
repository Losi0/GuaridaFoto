import {CogIcon} from '@sanity/icons/Cog'
import {defineField, defineType} from 'sanity'

const parrafos = 'Para separar en párrafos, dejá una línea en blanco entre ellos.'

export const configuracion = defineType({
  name: 'configuracion',
  title: 'Textos y datos del sitio',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'portada', title: 'Portada', default: true},
    {name: 'sobreMi', title: 'Sobre mí'},
    {name: 'sesiones', title: 'Sesiones'},
    {name: 'contacto', title: 'Contacto'},
  ],
  fields: [
    // Portada
    defineField({name: 'heroTitulo', title: 'Título principal', type: 'string', group: 'portada'}),
    defineField({name: 'heroSubtitulo', title: 'Subtítulo', type: 'text', rows: 2, group: 'portada'}),
    defineField({
      name: 'heroImagen',
      title: 'Foto de portada',
      type: 'image',
      group: 'portada',
      description: 'Ideal una foto horizontal. El texto va encima, abajo a la izquierda.',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Descripción de la foto', type: 'string'})],
    }),

    // Sobre mí
    defineField({name: 'sobreMiTitulo', title: 'Título', type: 'string', group: 'sobreMi'}),
    defineField({
      name: 'sobreMiTexto',
      title: 'Texto',
      type: 'text',
      rows: 12,
      group: 'sobreMi',
      description: parrafos,
    }),
    defineField({
      name: 'sobreMiImagen',
      title: 'Foto',
      type: 'image',
      group: 'sobreMi',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Descripción de la foto', type: 'string'})],
    }),

    // Sesiones
    defineField({name: 'serviciosTitulo', title: 'Título', type: 'string', group: 'sesiones'}),
    defineField({
      name: 'serviciosTexto',
      title: 'Texto debajo del título',
      type: 'text',
      rows: 6,
      group: 'sesiones',
      description: parrafos,
    }),

    // Contacto
    defineField({
      name: 'whatsapp',
      title: 'WhatsApp',
      type: 'string',
      group: 'contacto',
      description: 'Con código de país, sin espacios ni +. Ejemplo: 59891360067',
      validation: (rule) =>
        rule.regex(/^\d{8,15}$/, {name: 'número'}).error('Solo números, con código de país (598…)'),
    }),
    defineField({
      name: 'instagram',
      title: 'Usuario de Instagram',
      type: 'string',
      group: 'contacto',
      description: 'Sin @. Ejemplo: guaridafoto',
    }),
    defineField({
      name: 'email',
      title: 'Email público (opcional)',
      type: 'string',
      group: 'contacto',
      description: 'Se muestra en la sección de contacto. Dejalo vacío si no querés mostrarlo.',
    }),
    defineField({name: 'zona', title: 'Zona', type: 'string', group: 'contacto'}),
  ],
  preview: {prepare: () => ({title: 'Textos y datos del sitio'})},
})
