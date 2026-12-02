import {PackageIcon} from '@sanity/icons/Package'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const servicio = defineType({
  name: 'servicio',
  title: 'Pack de sesión',
  type: 'document',
  icon: PackageIcon,
  orderings: [orderRankOrdering],
  fields: [
    defineField({
      name: 'titulo',
      title: 'Nombre del pack',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción de la sesión',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'incluye',
      title: 'Qué incluye',
      description: 'Un ítem por línea de la lista.',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'precio',
      title: 'Precio',
      type: 'string',
      description: 'Tal cual se muestra, por ejemplo "$3.900" o "Consultar".',
    }),
    orderRankField({type: 'servicio'}),
  ],
  preview: {select: {title: 'titulo', subtitle: 'precio'}},
})
