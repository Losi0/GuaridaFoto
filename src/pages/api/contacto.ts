import type { APIRoute } from 'astro';

// Esta ruta corre en el servidor (función de Netlify), no se genera como página estática.
export const prerender = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (datos: object, status = 200) =>
  new Response(JSON.stringify(datos), { status, headers: { 'Content-Type': 'application/json' } });

const limpiar = (valor: unknown, max: number) => String(valor ?? '').trim().slice(0, max);

export const POST: APIRoute = async ({ request }) => {
  let cuerpo: Record<string, unknown>;
  try {
    cuerpo = await request.json();
  } catch {
    return json({ error: 'Datos inválidos.' }, 400);
  }

  // Si un bot completó el campo trampa, respondemos OK sin enviar nada
  if (limpiar(cuerpo.sitio_web, 200)) return json({ ok: true });

  const nombre = limpiar(cuerpo.nombre, 100);
  const email = limpiar(cuerpo.email, 150);
  const telefono = limpiar(cuerpo.telefono, 40);
  const servicio = limpiar(cuerpo.servicio, 100);
  const animal = limpiar(cuerpo.animal, 100);
  const mensaje = limpiar(cuerpo.mensaje, 3000);

  if (!nombre || !mensaje || !EMAIL_RE.test(email)) {
    return json({ error: 'Revisá los campos: nombre, un email válido y el mensaje son obligatorios.' }, 400);
  }

  const texto = [
    'Nueva consulta desde la web de Fotos Guarida',
    '',
    `Nombre: ${nombre}`,
    `Email: ${email}`,
    `Teléfono: ${telefono || '-'}`,
    `Servicio: ${servicio || 'No especificado'}`,
    `Animal: ${animal || '-'}`,
    '',
    'Mensaje:',
    mensaje,
  ].join('\n');

  const apiKey = import.meta.env.RESEND_API_KEY;
  const para = import.meta.env.CONTACT_TO_EMAIL;
  const desde = import.meta.env.CONTACT_FROM_EMAIL || 'Fotos Guarida <onboarding@resend.dev>';

  if (!apiKey || !para) {
    if (import.meta.env.DEV) {
      // En local sin configurar, mostramos el email en la terminal en lugar de enviarlo
      console.log('\n[contacto] Email NO enviado (faltan RESEND_API_KEY / CONTACT_TO_EMAIL). Contenido:\n' + texto + '\n');
      return json({ ok: true });
    }
    console.error('[contacto] Faltan variables de entorno RESEND_API_KEY o CONTACT_TO_EMAIL');
    return json({ error: 'El formulario no está disponible en este momento. Escribime por otro medio.' }, 500);
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: desde,
      to: [para],
      reply_to: email,
      subject: `Nueva consulta de ${nombre}${servicio ? ` · ${servicio}` : ''}`,
      text: texto,
    }),
  });

  if (!res.ok) {
    console.error('[contacto] Error de Resend:', res.status, await res.text());
    return json({ error: 'No se pudo enviar el mensaje. Probá de nuevo en unos minutos.' }, 502);
  }

  return json({ ok: true });
};
