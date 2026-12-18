// Ofuscación del correo contra bots: base64 del texto invertido.
// El HTML lleva solo el código; el navegador arma el enlace al cargar.

const invertir = (s: string) => [...s].reverse().join('');

export function codificar(correo: string): string {
  return btoa(invertir(correo));
}

export function decodificar(codigo: string): string {
  return invertir(atob(codigo));
}
