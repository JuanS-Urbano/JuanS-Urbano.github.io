// Sin servicio de envío configurado, el formulario arma un correo listo en el programa del visitante.
// Dirección del formulario en Formspree (https://formspree.io/f/…). Vacía: se usa el programa de correo.
export const FORMULARIO_URL = 'https://formspree.io/f/xvkrbakn';

export type Datos = { nombre: string; correo: string; mensaje: string };

export function armarMailto(destino: string, d: Datos): string {
  const q = (s: string) => encodeURIComponent(s);
  const asunto = `Mensaje desde el portafolio: ${d.nombre}`;
  const cuerpo = `${d.mensaje}\n\n${d.nombre} · ${d.correo}`;
  return `mailto:${destino}?subject=${q(asunto)}&body=${q(cuerpo)}`;
}
