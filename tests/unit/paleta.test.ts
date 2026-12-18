import { describe, expect, it } from 'vitest';
import { contraste } from '../../src/lib/color';
import { SUPERFICIES, TEXTO, cssDeTokens } from '../../src/lib/paleta';

describe('paleta oscura cobre', () => {
  it('usa los valores del prototipo aprobado', () => {
    expect(SUPERFICIES.pagina).toBe('#14161A');
    expect(TEXTO.acento).toBe('#D9925B');
  });

  it('todo rol de texto pasa 4.5:1 sobre todas las superficies', () => {
    for (const color of [TEXTO.principal, TEXTO.secundario, TEXTO.acento, TEXTO.etiqueta]) {
      for (const fondo of Object.values(SUPERFICIES)) {
        expect(contraste(color, fondo)).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it('el texto del botón sólido pasa 4.5:1 sobre el cobre', () => {
    expect(contraste(TEXTO.sobreAcento, TEXTO.acento)).toBeGreaterThanOrEqual(4.5);
  });

  it('cssDeTokens declara las variables en :root', () => {
    const css = cssDeTokens();
    expect(css).toMatch(/^:root\{/);
    expect(css).toContain('--pagina:#14161A');
    expect(css).toContain('--acento:#D9925B');
  });
});
