import { expect, test } from '@playwright/test';

const interactivos = () =>
  Array.from(document.querySelectorAll('a, button')).map((el) => {
    const cs = getComputedStyle(el);
    return { duracion: cs.transitionDuration, curva: cs.transitionTimingFunction };
  });

test('los enlaces responden en 160 ms con la curva de salida suave', async ({ page }) => {
  await page.goto('/');
  const enlace = page.locator('#proyectos a').first();
  const cs = await enlace.evaluate((el) => {
    const s = getComputedStyle(el);
    return { duracion: s.transitionDuration, curva: s.transitionTimingFunction };
  });
  expect(cs.duracion.split(', ').every((d) => d === '0.16s')).toBe(true);
  expect(cs.curva).toContain('cubic-bezier(0.2, 0, 0, 1)');
});

test('ninguna sección entra con animación', async ({ page }) => {
  await page.goto('/');
  const animadas = await page.evaluate(() =>
    Array.from(document.querySelectorAll('section, header, main > div, footer, article'))
      .filter((el) => getComputedStyle(el).animationName !== 'none').length,
  );
  expect(animadas).toBe(0);
});

test('el foco visible es un contorno de 2 px', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  const contorno = await page.evaluate(() => {
    const s = getComputedStyle(document.activeElement!);
    return { ancho: s.outlineWidth, estilo: s.outlineStyle };
  });
  expect(contorno).toEqual({ ancho: '2px', estilo: 'solid' });
});

test.describe('con movimiento reducido', () => {
  test.use({ reducedMotion: 'reduce' });

  test('no hay transiciones ni desplazamiento suave', async ({ page }) => {
    await page.goto('/');
    const lista = await page.evaluate(interactivos);
    expect(lista.filter((x) => x.duracion.split(', ').some((d) => d !== '0s'))).toEqual([]);
    const desplazamiento = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
    expect(desplazamiento).toBe('auto');
  });
});
