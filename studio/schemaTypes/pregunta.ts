import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {defineField, defineType} from 'sanity'

export const pregunta = defineType({
  name: 'pregunta',
  title: 'Pregunta frecuente',
  type: 'document',
  icon: HelpCircleIcon,
  orderings: [orderRankOrdering],
  fields: [
    defineField({
      name: 'pregunta',
      title: 'Pregunta',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'respuesta',
      title: 'Respuesta',
      type: 'text',
      rows: 5,
      description: 'Para separar en párrafos, dejá una línea en blanco entre ellos.',
      validation: (rule) => rule.required(),
    }),
    orderRankField({type: 'pregunta'}),
  ],
  preview: {select: {title: 'pregunta', subtitle: 'respuesta'}},
})
