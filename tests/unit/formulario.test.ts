import { describe, expect, it } from 'vitest';
import { armarMailto } from '../../src/lib/formulario';

describe('formulario sin servicio de envío', () => {
  it('arma un mailto con asunto y cuerpo codificados', () => {
    const url = armarMailto('a@b.co', { nombre: 'Ana Pérez', correo: 'ana@x.co', mensaje: 'Hola & chao' });
    expect(url.startsWith('mailto:a@b.co?')).toBe(true);
    const q = new URLSearchParams(url.split('?')[1]);
    expect(q.get('subject')).toBe('Mensaje desde el portafolio: Ana Pérez');
    expect(q.get('body')).toBe('Hola & chao\n\nAna Pérez · ana@x.co');
    expect(url).not.toContain('+');
  });
});
