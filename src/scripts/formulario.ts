// Envía el formulario de contacto: al servicio configurado o, sin él, abriendo el programa de correo.
import { decodificar } from '../lib/correo';
import { armarMailto } from '../lib/formulario';

export function iniciarFormulario(raiz: ParentNode = document): void {
  const form = raiz.querySelector<HTMLFormElement>('form[data-formulario]');
  const boton = form?.querySelector<HTMLButtonElement>('button[type="submit"]');
  const aviso = form?.querySelector<HTMLElement>('[data-aviso-form]');
  const codigo = form?.dataset.correo;
  if (!form || !boton || !aviso || !codigo) return;
  const textos = boton.dataset;

  form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const f = new FormData(form);
    const datos = { nombre: String(f.get('nombre')), correo: String(f.get('correo')), mensaje: String(f.get('mensaje')) };
    const servicio = form.dataset.servicio;

    if (!servicio) {
      location.href = armarMailto(decodificar(codigo), datos);
      aviso.textContent = textos.abriendo ?? '';
      return;
    }

    boton.disabled = true;
    aviso.textContent = textos.enviando ?? '';
    try {
      const r = await fetch(servicio, { method: 'POST', body: f, headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(String(r.status));
      form.reset();
      aviso.textContent = textos.enviado ?? '';
    } catch {
      aviso.textContent = textos.error ?? '';
    } finally {
      boton.disabled = false;
    }
  });
}
