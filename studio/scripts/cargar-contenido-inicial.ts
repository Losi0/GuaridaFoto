/**
 * Carga en Sanity los textos que ya tiene la web (packs, preguntas, Sobre mí, contacto)
 * y la foto de Santi, para que el panel no arranque vacío.
 *
 * Uso (desde la carpeta studio):  npx sanity exec scripts/cargar-contenido-inicial.ts --with-user-token
 *
 * Se puede correr más de una vez: usa IDs fijos y reemplaza lo que haya con esos IDs.
 * OJO: si Santi ya editó esos documentos en el panel, volver a correrlo pisa sus cambios.
 */
import {createReadStream} from 'node:fs'
import path from 'node:path'
import {getCliClient} from 'sanity/cli'
import {textos} from '../../src/data/textos'

const client = getCliClient({apiVersion: '2025-01-01'})

// Orden inicial compatible con el plugin de ordenar arrastrando
const rank = (i: number) => `0|${(100000 + i * 1000).toString(36)}:`

async function main() {
  console.log('Subiendo foto de Sobre mí...')
  const foto = await client.assets.upload(
    'image',
    createReadStream(path.resolve(process.cwd(), '../src/assets/sobre-mi.jpeg')),
    {filename: 'sobre-mi.jpeg'},
  )

  const tx = client.transaction()

  tx.createOrReplace({
    _id: 'configuracion',
    _type: 'configuracion',
    heroTitulo: textos.heroTitulo,
    heroSubtitulo: textos.heroSubtitulo,
    sobreMiTitulo: textos.sobreMiTitulo,
    sobreMiTexto: textos.sobreMiParrafos.join('\n\n'),
    sobreMiImagen: {
      _type: 'image',
      asset: {_type: 'reference', _ref: foto._id},
      alt: 'Santi, fotógrafo de animales de Fotos Guarida, sonriendo',
    },
    serviciosTitulo: textos.serviciosTexto.titulo,
    serviciosTexto: textos.serviciosTexto.parrafos.join('\n\n'),
    whatsapp: textos.contacto.whatsapp,
    instagram: textos.contacto.instagram,
    zona: textos.contacto.zona,
  })

  textos.servicios.forEach((s, i) =>
    tx.createOrReplace({
      _id: `servicio-${i + 1}`,
      _type: 'servicio',
      titulo: s.titulo,
      descripcion: s.descripcion,
      incluye: s.incluye,
      precio: s.precio,
      orderRank: rank(i),
    }),
  )

  textos.preguntas.forEach((p, i) =>
    tx.createOrReplace({
      _id: `pregunta-${i + 1}`,
      _type: 'pregunta',
      pregunta: p.pregunta,
      respuesta: p.respuesta.join('\n\n'),
      orderRank: rank(i),
    }),
  )

  await tx.commit()
  console.log(
    `Listo: configuración, ${textos.servicios.length} packs y ${textos.preguntas.length} preguntas cargados.`,
  )
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
