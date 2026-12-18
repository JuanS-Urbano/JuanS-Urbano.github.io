import { describe, expect, it } from 'vitest';
import { logoDe } from '../../src/lib/logos';
import { es } from '../../src/contenido/es';

const todas = es.tecnologias.grupos.flatMap((g) => g.items as readonly string[]);

describe('logotipos de tecnologías', () => {
  it('toda tecnología tiene logotipo o sigla', () => {
    for (const t of todas) {
      const l = logoDe(t);
      expect(l.tipo === 'svg' ? l.path.length > 10 : l.icono.length > 0, t).toBe(true);
    }
  });

  it('las que no tienen logotipo libre llevan un ícono genérico', () => {
    expect(logoDe('SQL')).toEqual({ tipo: 'generico', icono: 'database' });
    for (const t of ['C#', 'gRPC', 'VS Code']) expect(logoDe(t), t).toEqual({ tipo: 'generico', icono: 'codigo' });
  });

  it('casi todas tienen logotipo', () => {
    expect(todas.filter((t) => logoDe(t).tipo === 'svg').length).toBeGreaterThanOrEqual(todas.length - 4);
  });
});
