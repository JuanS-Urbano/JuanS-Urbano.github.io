import { expect, test } from '@playwright/test';
import { fallosDeContraste } from './util';

test.describe('sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('todo el texto pasa AA', async ({ page }) => {
    await page.goto('/');
    const alto = await page.evaluate(() => document.documentElement.scrollHeight);
    const fallos = [];
    for (let y = 0; y < alto; y += 300) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      fallos.push(...(await fallosDeContraste(page)));
    }
    expect(fallos).toEqual([]);
  });

  test('en móvil, los enlaces de la barra se ven sin necesidad del botón', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await expect(page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: /Proyectos/ })).toBeVisible();
  });

  test('el primer elemento enfocable es «Saltar al contenido»', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    await expect(page.locator(':focus')).toHaveText('Saltar al contenido');
  });
});
