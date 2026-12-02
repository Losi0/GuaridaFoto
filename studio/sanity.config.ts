import {esESLocale} from '@sanity/locale-es-es'
import {orderableDocumentListDeskItem} from '@sanity/orderable-document-list'
import {CogIcon} from '@sanity/icons/Cog'
import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {ImageIcon} from '@sanity/icons/Image'
import {PackageIcon} from '@sanity/icons/Package'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes} from './schemaTypes'

// "Textos y datos del sitio" es un documento único (no se pueden crear otros)
const SINGLETON = 'configuracion'

export default defineConfig({
  name: 'default',
  title: 'Guarida Fotografía',

  projectId: '4pl784sf',
  dataset: 'production',

  plugins: [
    esESLocale(),
    structureTool({
      title: 'Contenido',
      structure: (S, context) =>
        S.list()
          .title('Contenido')
          .items([
            orderableDocumentListDeskItem({
              type: 'foto',
              title: 'Fotos del portfolio',
              icon: ImageIcon,
              S,
              context,
            }),
            orderableDocumentListDeskItem({
              type: 'servicio',
              title: 'Packs de sesión',
              icon: PackageIcon,
              S,
              context,
            }),
            orderableDocumentListDeskItem({
              type: 'pregunta',
              title: 'Preguntas frecuentes',
              icon: HelpCircleIcon,
              S,
              context,
            }),
            S.divider(),
            S.listItem()
              .title('Textos y datos del sitio')
              .icon(CogIcon)
              .child(S.document().schemaType(SINGLETON).documentId(SINGLETON)),
          ]),
    }),
  ],

  schema: {
    types: schemaTypes,
    // El documento único no aparece en "Crear nuevo"
    templates: (templates) => templates.filter(({schemaType}) => schemaType !== SINGLETON),
  },

  document: {
    // Al documento único no se lo puede duplicar ni borrar
    actions: (acciones, {schemaType}) =>
      schemaType === SINGLETON
        ? acciones.filter(({action}) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : acciones,
  },
})
