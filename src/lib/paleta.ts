// Paleta oscura cobre (prototipo aprobado, Superdesign · dirección A).
// Fuente única de los colores: la usan el CSS (cssDeTokens) y las pruebas.

export const SUPERFICIES = {
  pagina: '#14161A',
  elevada: '#1C1F25',
  tarjeta: '#22262D',
} as const;

export const TEXTO = {
  principal: '#ECE7E1',
  secundario: '#A8A29A',
  acento: '#D9925B',
  etiqueta: '#E2A877',
  sobreAcento: '#14161A',
} as const;

export const LINEAS = {
  borde: '#2E333B',
  apagado: '#7D776F', // solo decorativo, nunca para texto
  tinte: 'rgba(217, 146, 91, 0.12)',
} as const;

export function cssDeTokens(): string {
  const v = {
    pagina: SUPERFICIES.pagina,
    elevada: SUPERFICIES.elevada,
    tarjeta: SUPERFICIES.tarjeta,
    texto: TEXTO.principal,
    secundario: TEXTO.secundario,
    acento: TEXTO.acento,
    etiqueta: TEXTO.etiqueta,
    'sobre-acento': TEXTO.sobreAcento,
    borde: LINEAS.borde,
    apagado: LINEAS.apagado,
    tinte: LINEAS.tinte,
  };
  return `:root{${Object.entries(v).map(([k, c]) => `--${k}:${c}`).join(';')}}`;
}
