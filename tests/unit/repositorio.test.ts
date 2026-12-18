import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// El repo será público: el correo no puede estar en claro en ningún archivo versionado.
const CORREO = ['juanse.urbama', 'gmail.com'].join('@');
const archivos = execSync('git ls-files', { encoding: 'utf8' })
  .split('\n')
  .filter((f) => f && !/\.(png|jpe?g|woff2?)$/.test(f));

describe('repositorio', () => {
  it('ningún archivo versionado contiene el correo en claro', () => {
    const con = archivos.filter((f) => readFileSync(f, 'utf8').includes(CORREO));
    expect(con).toEqual([]);
  });

  it('la publicación corre las pruebas antes de subir el sitio', () => {
    const flujo = readFileSync('.github/workflows/deploy.yml', 'utf8');
    const subir = flujo.indexOf('upload-pages-artifact');
    expect(flujo.indexOf('npm test')).toBeGreaterThan(-1);
    expect(flujo.indexOf('npm test')).toBeLessThan(subir);
    expect(flujo.indexOf('test:e2e')).toBeGreaterThan(-1);
    expect(flujo.indexOf('test:e2e')).toBeLessThan(subir);
  });
});
