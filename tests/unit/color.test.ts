import { describe, expect, it } from 'vitest';
import { contraste, mezclaOklab, oklchAHex } from '../../src/lib/color';

// Valores de referencia: salida de docs/tools/contraste.py (Fase 2).
describe('oklchAHex', () => {
  it('convierte la harina de cocina', () => {
    expect(oklchAHex({ l: 0.955, c: 0.016, h: 84 })).toBe('#F5EFE4');
  });
  it('convierte el acento cobre', () => {
    expect(oklchAHex({ l: 0.505, c: 0.115, h: 52 })).toBe('#974F1A');
  });
  it('convierte el gris del cierre', () => {
    expect(oklchAHex({ l: 0.185, c: 0, h: 0 })).toBe('#131313');
  });
});

describe('contraste', () => {
  it('calcula la razón WCAG del texto de cocina', () => {
    expect(contraste('#3A2015', '#F5EFE4')).toBeCloseTo(13.13, 2);
  });
  it('calcula la razón WCAG del acento de cocina', () => {
    expect(contraste('#974F1A', '#F5EFE4')).toBeCloseTo(5.32, 2);
  });
  it('es simétrico', () => {
    expect(contraste('#F5EFE4', '#3A2015')).toBe(contraste('#3A2015', '#F5EFE4'));
  });
});

describe('mezclaOklab', () => {
  it('devuelve el primer color en t = 0', () => {
    expect(mezclaOklab('#F5EFE4', '#EEEAE5', 0)).toBe('#F5EFE4');
  });
  it('devuelve el segundo color en t = 1', () => {
    expect(mezclaOklab('#F5EFE4', '#EEEAE5', 1)).toBe('#EEEAE5');
  });
  it('da un gris intermedio entre blanco y negro', () => {
    const medio = mezclaOklab('#FFFFFF', '#000000', 0.5);
    expect(medio).toMatch(/^#([0-9A-F]{2})\1\1$/);
    expect(medio).not.toBe('#FFFFFF');
    expect(medio).not.toBe('#000000');
  });
});
