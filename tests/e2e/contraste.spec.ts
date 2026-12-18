import { expect, test, type Page } from '@playwright/test';
import { fallosDeContraste, type Fallo } from './util';

async function barrer(page: Page, paso: number): Promise<Fallo[]> {
  const alto = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const fallos: Fallo[] = [];
  for (let y = 0; y <= alto; y += paso) {
    await page.evaluate((v) => {
      window.scrollTo(0, v);
      return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }, y);
    fallos.push(...(await fallosDeContraste(page)));
  }
  return fallos;
}

test('todo texto visible pasa AA en cualquier posición del scroll', async ({ page }) => {
  test.setTimeout(240_000);
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const fallos = await barrer(page, 120);
  expect(fallos.slice(0, 10)).toEqual([]);
});

test('el fondo es grafito de principio a fin', async ({ page }) => {
  await page.goto('/');
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(20, 22, 26)');
});

test.describe('pantalla baja (celular en horizontal)', () => {
  test.use({ viewport: { width: 844, height: 360 } });

  test('sin fallos de contraste ni errores en consola', async ({ page }) => {
    test.setTimeout(240_000);
    const errores: string[] = [];
    page.on('pageerror', (e) => errores.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errores.push(m.text()));
    await page.goto('/');
    const fallos = await barrer(page, 180);
    expect(fallos.slice(0, 10)).toEqual([]);
    expect(errores).toEqual([]);
  });
});
