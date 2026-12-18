// Menú de la barra en móvil: abre y cierra; se cierra al elegir una sección o con Escape.

export function iniciarMenu(raiz: ParentNode = document): void {
  const boton = raiz.querySelector<HTMLButtonElement>('[data-menu]');
  const nav = boton && raiz.querySelector<HTMLElement>(`#${boton.getAttribute('aria-controls')}`);
  if (!boton || !nav) return;

  const poner = (abierto: boolean) => {
    boton.setAttribute('aria-expanded', String(abierto));
    nav.classList.toggle('abierto', abierto);
  };

  boton.addEventListener('click', () => poner(boton.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) poner(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && boton.getAttribute('aria-expanded') === 'true') {
      poner(false);
      boton.focus();
    }
  });
}
