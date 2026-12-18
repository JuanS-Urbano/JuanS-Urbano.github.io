import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

// Armado por partes: el repo será público y no debe llevar el correo en claro.
const CORREO = ['juanse.urbama', 'gmail.com'].join('@');

test('el HTML publicado no contiene el correo en claro', () => {
  const html = readFileSync('dist/index.html', 'utf8');
  expect(html).not.toContain(CORREO);
  expect(html).not.toContain('mailto:juanse');
});

test('enlaces a GitHub y LinkedIn, y pie sin atribuciones', async ({ page }) => {
  await page.goto('/');
  const cierre = page.locator('#contacto');
  await expect(cierre.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/JuanS-Urbano');
  await expect(cierre.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/juanse-urbama/');
  const pie = (await page.locator('footer').innerText()).toLowerCase();
  expect(pie).toContain('juan sebastian urbano');
  expect(pie).not.toMatch(/hecho con|made with|generado/);
});

test('el contacto es solo el formulario: sin correo visible ni «Copiar correo»', async ({ page }) => {
  await page.goto('/');
  const c = page.locator('#contacto');
  await expect(c).not.toContainText('arroba');
  await expect(c).not.toContainText(CORREO);
  await expect(c.getByRole('button', { name: 'Copiar correo' })).toHaveCount(0);
});

test('los enlaces a GitHub y LinkedIn abren en una pestaña nueva', async ({ page }) => {
  await page.goto('/');
  for (const a of await page.locator('a[href*="linkedin.com"], a[href^="https://github.com/"]').all()) {
    await expect(a).toHaveAttribute('target', '_blank');
    await expect(a).toHaveAttribute('rel', /noopener/);
  }
});

test('formulario de contacto: nombre, correo y mensaje obligatorios', async ({ page }) => {
  await page.goto('/');
  const f = page.locator('#contacto form');
  await expect(f.getByLabel('Nombre')).toHaveAttribute('required', '');
  await expect(f.getByLabel('Correo')).toHaveAttribute('type', 'email');
  await expect(f.getByLabel('Mensaje')).toHaveAttribute('required', '');
  await expect(f.getByRole('button', { name: 'Enviar mensaje' })).toBeVisible();
  expect(await f.evaluate((el) => (el as HTMLFormElement).checkValidity())).toBe(false);
});

test('mapa de Bogotá en Google Maps', async ({ page }) => {
  await page.goto('/');
  const c = page.locator('#contacto');
  const mapa = c.locator('iframe[title="Mapa de Bogotá, Colombia"]');
  await expect(mapa).toHaveAttribute('src', /maps\.google\.com/);
  await expect(mapa).toHaveAttribute('loading', 'lazy');
  await expect(c).toContainText('Bogotá, Colombia');
});

test('el formulario envía a Formspree y avisa sin salir de la página', async ({ page }) => {
  let recibido = '';
  await page.route('https://formspree.io/f/xvkrbakn', async (ruta) => {
    recibido = ruta.request().postData() ?? '';
    await ruta.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
  });
  await page.goto('/');
  const f = page.locator('#contacto form');
  await expect(f).toHaveAttribute('action', 'https://formspree.io/f/xvkrbakn');
  await f.getByLabel('Nombre').fill('Ana Prueba');
  await f.getByLabel('Correo').fill('ana@ejemplo.com');
  await f.getByLabel('Mensaje').fill('Hola, esto es una prueba.');
  await f.getByRole('button', { name: 'Enviar mensaje' }).click();
  await expect(f.locator('[data-aviso-form]')).toHaveText('Mensaje enviado. Te respondo pronto.');
  expect(recibido).toContain('Ana Prueba');
  await expect(f.getByLabel('Nombre')).toHaveValue('');
});

test('si Formspree falla, lo dice y no borra el mensaje', async ({ page }) => {
  await page.route('https://formspree.io/f/xvkrbakn', (ruta) => ruta.fulfill({ status: 500, body: '' }));
  await page.goto('/');
  const f = page.locator('#contacto form');
  await f.getByLabel('Nombre').fill('Ana Prueba');
  await f.getByLabel('Correo').fill('ana@ejemplo.com');
  await f.getByLabel('Mensaje').fill('Hola.');
  await f.getByRole('button', { name: 'Enviar mensaje' }).click();
  await expect(f.locator('[data-aviso-form]')).toHaveText('No se pudo enviar. Inténtalo de nuevo en un momento.');
  await expect(f.getByLabel('Mensaje')).toHaveValue('Hola.');
});
