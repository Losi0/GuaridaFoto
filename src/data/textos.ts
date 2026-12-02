// Textos del sitio. Se usan como respaldo mientras no haya contenido en Sanity,
// y para la carga inicial del panel (studio/scripts/cargar-contenido-inicial.ts).
import type { Contenido } from '../lib/types';

export const textos = {
  heroTitulo: 'Retratos que cuentan quiénes son',
  heroSubtitulo: 'Fotografía de animales en Montevideo, con paciencia, luz natural y mucho cariño.',
  sobreMiTitulo: 'Sobre mí',
  sobreMiParrafos: [
    '¡Hola! Soy Santi, un apasionado por los animales y la fotografía.',
    'Desde siempre sentí una sensibilidad especial hacia ellos. No los veo como “mascotas”, sino como compañeros: seres que nos eligen y a quienes acompañamos como tutores y guardianes. A lo largo de mi vida tuve compañeros que me marcaron profundamente y, en cierta forma, son ellos quienes me trajeron hasta este espacio, guiándome hacia la manera en que hoy miro, siento y registro el vínculo humano–animal.',
    'Crecí con esa empatía, observando cómo cada uno de ellos tiene una historia, una voz y un lugar profundo en nuestras vidas.',
    'Hoy, desde la fotografía, busco honrar ese vínculo. Me mueve la necesidad de darles voz, presencia y memoria, porque cada mirada y cada gesto cuenta algo que merece ser guardado.',
  ],
  serviciosTexto: {
    titulo: 'Podés elegir entre estos 3 paquetes',
    parrafos: [
      'Luego de la sesión te enviaré una galería web con todas las fotos para que elijas las que más te gusten. Esas son las que edito y te entrego.',
      'Según el pack que elijas es la cantidad de fotos a seleccionar, pero, independientemente de eso, podés sumar todas las fotos que quieras de la galería a un costo de $200 cada una extra.',
    ],
  },
  servicios: [
    {
      titulo: 'Pack 1',
      descripcion: 'Sesión de 1 hora aprox. en domicilio o exteriores dentro de Montevideo.',
      incluye: ['10 fotos digitales editadas en HD', 'Entrega por Drive o nube online'],
      precio: '$3.900',
    },
    {
      titulo: 'Pack 2',
      descripcion: 'Sesión de 1 o 2 horas aprox. en domicilio o exteriores dentro de Montevideo.',
      incluye: [
        '20 fotos digitales editadas en HD',
        'Entrega por Drive o nube online',
        'Las 20 fotos también impresas en 13x18\u00a0cm',
      ],
      precio: '$8.000',
    },
    {
      titulo: 'Pack 3',
      descripcion: 'Sesión de 1 o 2 horas aprox. en domicilio o exteriores dentro de Montevideo.',
      incluye: [
        '30 fotos digitales editadas en HD',
        'Entrega por Drive o nube online',
        'Las 30 fotos también impresas en 13x18\u00a0cm',
        'Cuadro en tamaño a elección',
      ],
      precio: 'Consultar',
    },
  ],
  preguntas: [
    {
      pregunta: '¿Cuánto dura la sesión?',
      respuesta: [
        'La duración es flexible. Suelo trabajar entre 45 minutos y 2 horas, pero me adapto al ritmo y a la energía de tu compañero. No hay apuros: la sesión se da a su propio tiempo.',
      ],
    },
    {
      pregunta: '¿Qué incluye la sesión?',
      respuesta: [
        'Incluye el tiempo de sesión y la edición cuidada de las imágenes en alta calidad, listas para descargar e imprimir si quisieran. Según el plan que elijas, cambia la cantidad de fotos entregadas.',
      ],
    },
    {
      pregunta: '¿Dónde se hacen las sesiones?',
      respuesta: [
        'Las sesiones se hacen en el lugar donde vos y tu compañero pueden estar verdaderamente relajados: su hogar, su entorno cotidiano o un espacio tranquilo al aire libre. Lo importante es que ambos se sientan cómodos para conectar tal cual son, sin presiones ni expectativas. Ahí es donde las imágenes genuinas suceden.',
      ],
    },
    {
      pregunta: '¿Quiénes participan de la sesión?',
      respuesta: [
        '¡Toda la familia! La cantidad de personas y animales que sean. Si convivís con más de un compañero animal, se retratan a todos. Trabajo respetando la dinámica del grupo, sus energías y su manera de relacionarse entre sí.',
        'En sesiones con varios integrantes, los resultados suelen ser más variados y menos individuales, porque la atención y la interacción se distribuyen entre todos. Pero ahí justamente está la riqueza: se registra la esencia de la manada, su convivencia real y los vínculos que los unen entre ellos y con ustedes.',
      ],
    },
    {
      pregunta: '¿Cómo preparo a mi compañero antes de la sesión?',
      respuesta: [
        'No se requiere una preparación especial. Basta con que esté cómodo: un paseo previo siempre viene bien para regular energías, agua disponible y algún premio o juguete que le genere confianza. Lo importante es que sea un momento tranquilo para él/ellos.',
      ],
    },
    {
      pregunta: '¿Cuándo recibo las fotos?',
      respuesta: [
        'El tiempo de entrega es de aproximadamente 20 días luego de elegidas en la galería web. Se comparten en alta calidad por Drive.',
      ],
    },
    {
      pregunta: '¿Cómo se reserva?',
      respuesta: [
        'Podés escribirme directamente y coordinamos día, lugar y estilo de sesión. Una vez confirmada la fecha, te envío los datos para la seña.',
      ],
    },
    {
      pregunta: '¿Qué pasa si llueve o si no se sienten bien ese día?',
      respuesta: ['Podemos reprogramar sin problema.'],
    },
  ],
  contacto: {
    zona: 'Montevideo, Uruguay',
    instagram: 'guaridafoto',
    whatsapp: '59891360067',
  },
} satisfies Record<string, unknown> & Pick<Contenido, 'serviciosTexto' | 'servicios' | 'preguntas' | 'contacto'>;
