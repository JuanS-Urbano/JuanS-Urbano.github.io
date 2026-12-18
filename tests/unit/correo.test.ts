import { describe, expect, it } from 'vitest';
import { codificar, decodificar } from '../../src/lib/correo';

const CORREO = ['juanse.urbama', 'gmail.com'].join('@');

describe('correo ofuscado', () => {
  it('ida y vuelta devuelve el mismo correo', () => {
    expect(decodificar(codificar(CORREO))).toBe(CORREO);
  });

  it('el código no contiene el correo ni sus partes legibles', () => {
    const c = codificar(CORREO);
    expect(c).not.toContain('@');
    expect(c).not.toContain('juanse');
    expect(c).not.toContain('gmail');
  });
});
