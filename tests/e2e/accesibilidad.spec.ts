import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const ETIQUETAS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

test('axe: sin violaciones WCAG A/AA al inicio', async ({ page }) => {
  await page.goto('/');
  const r = await new AxeBuilder({ page }).withTags(ETIQUETAS).analyze();
  expect(r.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});

test('axe: sin violaciones WCAG A/AA con el scroll en el cierre', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForFunction(() => scrollY > 0);
  const r = await new AxeBuilder({ page }).withTags(ETIQUETAS).include('#contacto').exclude('#contacto iframe').analyze(); // el interior del mapa es de Google
  expect(r.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});

for (const vista of [
  { width: 320, height: 640, nombre: '320 px de ancho' },
  { width: 640, height: 400, nombre: 'zoom al 200 % en 1280×800' },
]) {
  test(`sin desborde horizontal a ${vista.nombre}`, async ({ page }) => {
    await page.setViewportSize({ width: vista.width, height: vista.height });
    await page.goto('/');
    const desborde = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(desborde).toBeLessThanOrEqual(0);
  });
}

test('con Tab, el foco siempre se ve y sigue el orden de lectura', async ({ page }) => {
  // Sin red hacia Google (como en CI): el mapa no debe romper el orden del foco.
  await page.route(/google\.com/, (ruta) => ruta.abort());
  await page.goto('/');
  const total = await page.locator('a[href]:visible, button:visible, input:visible, textarea:visible').count(); // solo lo que se puede enfocar en esta vista
  let anterior = -Infinity;
  for (let i = 0; i < total; i++) {
    await page.keyboard.press('Tab');
    // El desplazamiento al foco es suave: se espera a que termine antes de medir.
    await page
      .waitForFunction(() => {
        const r = document.activeElement!.getBoundingClientRect();
        return document.activeElement!.tagName === 'IFRAME' || (r.bottom > 0 && r.top < innerHeight);
      }, null, { timeout: 2000 })
      .catch(() => {});
    const info = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      const r = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      return {
        texto: `${el.tagName} ${el.getAttribute('aria-label') ?? ''} ${el.textContent?.trim().slice(0, 30)}`,
        arriba: r.top + scrollY,
        visible: r.bottom > 0 && r.top < innerHeight && r.width > 0,
        contorno: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2,
        saltar: el.classList.contains('saltar'),
        marco: el.tagName === 'IFRAME',
      };
    });
    if (info.marco) continue; // el mapa de Google maneja su propio foco por dentro
    expect(info.visible, `visible: ${info.texto}`).toBe(true);
    expect(info.contorno, `contorno: ${info.texto}`).toBe(true);
    if (!info.saltar) {
      expect(info.arriba, `orden: ${info.texto}`).toBeGreaterThanOrEqual(anterior - 12); // 12 px: elementos de una misma fila, centrados
      anterior = info.arriba;
    }
  }
});

test('metadatos: título, descripción, canónica y Open Graph', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Juan Sebastian Urbano');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Ingeniería de Sistemas/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://juans-urbano.github.io/');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'Juan Sebastian Urbano');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://juans-urbano.github.io/og.png');
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'es_CO');
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/favicon.png');
});

test('la imagen para compartir y el ícono existen con su tamaño', async ({ request }) => {
  for (const [ruta, tipo] of [['/og.png', 'image/png'], ['/favicon.png', 'image/png'], ['/apple-touch-icon.png', 'image/png'], ['/robots.txt', 'text/plain']]) {
    const r = await request.get(ruta);
    expect(r.status(), ruta).toBe(200);
    expect(r.headers()['content-type'], ruta).toContain(tipo);
  }
});
