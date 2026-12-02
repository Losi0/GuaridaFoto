import {ImageIcon} from '@sanity/icons/Image'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {defineField, defineType} from 'sanity'

export const foto = defineType({
  name: 'foto',
  title: 'Foto del portfolio',
  type: 'document',
  icon: ImageIcon,
  orderings: [orderRankOrdering],
  fields: [
    defineField({
      name: 'imagen',
      title: 'Foto',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required().error('Subí una foto'),
      fields: [
        defineField({
          name: 'alt',
          title: 'Descripción de la foto',
          type: 'string',
          description:
            'Qué se ve en la foto, por ejemplo: "Golden retriever corriendo en la playa". Ayuda a aparecer en Google y a personas con lectores de pantalla.',
        }),
      ],
    }),
    defineField({
      name: 'titulo',
      title: 'Título (opcional)',
      type: 'string',
      description: 'Se muestra sobre la foto. Por ejemplo: "Luna, 3 años".',
    }),
    orderRankField({type: 'foto'}),
  ],
  preview: {
    select: {title: 'titulo', subtitle: 'imagen.alt', media: 'imagen'},
    prepare: ({title, subtitle, media}) => ({
      title: title || subtitle || 'Foto sin título',
      subtitle: title ? subtitle : undefined,
      media,
    }),
  },
})
