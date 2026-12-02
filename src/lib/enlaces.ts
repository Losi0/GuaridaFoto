const MENSAJE_WHATSAPP = '¡Hola Santi! Vi tu web de Fotos Guarida y quiero consultar por una sesión.';

export const linkWhatsapp = (numero?: string) =>
  numero ? `https://wa.me/${numero.replace(/\D/g, '')}?text=${encodeURIComponent(MENSAJE_WHATSAPP)}` : null;

export const linkInstagram = (usuario?: string) =>
  usuario ? `https://instagram.com/${usuario.replace(/^@/, '')}` : null;

/** "59891360067" -> "+598 91 360 067" */
export const formatearTelefonoUY = (numero: string) => {
  const d = numero.replace(/\D/g, '');
  const m = d.match(/^598(\d{2})(\d{3})(\d{3})$/);
  return m ? `+598 ${m[1]} ${m[2]} ${m[3]}` : `+${d}`;
};
