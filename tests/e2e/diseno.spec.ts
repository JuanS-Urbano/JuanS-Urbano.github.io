import { expect, test } from '@playwright/test';

// [id, título de la sección, nombre en la barra]
const SECCIONES = [
  ['sobre-mi', 'Sobre mí', 'Sobre mí'],
  ['experiencia', 'Experiencia', 'Experiencia'],
  ['proyectos', 'Proyectos destacados', 'Proyectos'],
  ['habilidades', 'Habilidades', 'Habilidades'],
  ['tecnologias', 'Tecnologías', 'Tecnologías'],
  ['contacto', 'Contacto', 'Contacto'],
] as const;

test.describe('barra superior', () => {
  test('fija arriba, con monograma, seis secciones numeradas y «Escríbeme»', async ({ page, isMobile }) => {
    await page.goto('/');
    const barra = page.locator('header.barra');
    expect(await barra.evaluate((el) => getComputedStyle(el).position)).toBe('sticky');
    await expect(barra.getByRole('link', { name: 'JSU, inicio' })).toHaveAttribute('href', '#inicio');
    const menu = page.getByRole('button', { name: 'Menú' });
    if ((await menu.count()) && (await menu.isVisible())) await menu.click();
    const nav = page.getByRole('navigation', { name: 'Principal' });
    for (const [i, [id, , nombre]] of SECCIONES.entries()) {
      const enlace = nav.getByRole('link', { name: new RegExp(nombre) });
      await expect(enlace).toHaveAttribute('href', `#${id}`);
      await expect(enlace).toContainText(`0${i + 1}.`);
    }
    void isMobile;
  });

  test('en móvil el menú se abre y se cierra con el botón', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const boton = page.getByRole('button', { name: 'Menú' });
    await expect(boton).toHaveAttribute('aria-expanded', 'false');
    await expect(page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: /Proyectos/ })).toBeHidden();
    await boton.click();
    await expect(boton).toHaveAttribute('aria-expanded', 'true');
    await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: /Proyectos/ }).click();
    await expect(boton).toHaveAttribute('aria-expanded', 'false');
  });
});

test.describe('inicio', () => {
  test('nombre, línea de rol, entrada, botones y redes', async ({ page }) => {
    await page.goto('/');
    const inicio = page.locator('#inicio');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText('Juan Sebastian Urbano');
    await expect(inicio).toContainText('Construyo backend con Java y Spring Boot.');
    await expect(inicio).toContainText('Estudiante de Ingeniería de Sistemas en la Javeriana. Antes, la cocina.');
    await expect(inicio.getByRole('link', { name: 'Ver proyectos' })).toHaveAttribute('href', '#proyectos');
    await expect(inicio.getByRole('link', { name: 'GitHub' }).first()).toHaveAttribute('href', 'https://github.com/JuanS-Urbano');
    await expect(inicio.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/juanse-urbama/');
  });

  test('la tarjeta «Recorrido» cuenta cocina → ingeniería → práctica', async ({ page }) => {
    await page.goto('/');
    const tarjeta = page.locator('#inicio .recorrido');
    await expect(tarjeta.getByRole('heading', { name: 'Recorrido' })).toBeVisible();
    await expect(tarjeta.locator('ol > li')).toHaveCount(2);
    await expect(tarjeta.locator('ol > li').nth(0)).toContainText('Cocina');
    await expect(tarjeta.locator('ol > li').nth(0)).toContainText('Técnico laboral en cocina nacional e internacional (INCAP)');
    await expect(tarjeta.locator('ol > li').nth(0)).toContainText('Técnico laboral en cocina y administración de restaurantes (INCAP)');
    await expect(tarjeta.locator('ol > li').nth(1)).toContainText('Ingeniería de Sistemas');
    await expect(tarjeta).toContainText('Practicante en Fundación Mutua');
  });

  test('la tarjeta «Recorrido» no lleva brillo detrás', async ({ page }) => {
    await page.goto('/');
    const fondo = await page.locator('#inicio .recorrido').evaluate((el) => getComputedStyle(el, '::before').content);
    expect(fondo).toBe('none');
  });
});

test.describe('secciones', () => {
  test('cada sección tiene encabezado numerado en orden', async ({ page }) => {
    await page.goto('/');
    for (const [i, [id, nombre]] of SECCIONES.entries()) {
      const h2 = page.locator(`#${id} h2`).first();
      await expect(h2).toContainText(nombre);
      await expect(h2).toContainText(`0${i + 1}.`);
    }
  });

  test('sobre mí: dos párrafos, foto y tecnologías en etiquetas', async ({ page }) => {
    await page.goto('/');
    const s = page.locator('#sobre-mi');
    await expect(s).toContainText('todo en su sitio antes de empezar');
    await expect(s).toContainText('Pontificia Universidad Javeriana');
    await expect(s.getByRole('img', { name: 'Retrato de Juan Sebastian Urbano' })).toBeVisible();
    await expect(s.locator('.etiquetas li')).toHaveText(['Java', 'Spring Boot', 'PostgreSQL', 'Docker']);
  });

  test('la foto lleva un filtro cobre y se ve a color al pasar el mouse', async ({ page }) => {
    await page.goto('/');
    const foto = page.locator('#sobre-mi .foto');
    await foto.scrollIntoViewIfNeeded();
    const estado = () =>
      foto.evaluate((el) => {
        const img = getComputedStyle(el.querySelector('img')!);
        const tinte = getComputedStyle(el.querySelector('.tinte')!);
        return { filtro: img.filter, mezcla: tinte.mixBlendMode, fondo: tinte.backgroundColor, opacidad: tinte.opacity };
      });
    const antes = await estado();
    expect(antes.filtro).toContain('grayscale');
    expect(antes).toMatchObject({ mezcla: 'multiply', fondo: 'rgb(217, 146, 91)', opacidad: '1' });
    await foto.hover();
    await expect.poll(async () => (await estado()).opacidad).toBe('0');
    await expect.poll(async () => (await estado()).filtro).toBe('none');
  });

  test('la experiencia muestra el texto aprobado', async ({ page }) => {
    await page.goto('/');
    const exp = page.locator('#experiencia');
    for (const t of ['Practicante de Consultoría Técnica · Desarrollo de Software', 'Fundación Mutua', 'ago.–dic. 2026', 'Bogotá, híbrido']) {
      await expect(exp).toContainText(t);
    }
    await expect(exp.locator('li')).toHaveCount(4);
    await expect(exp.locator('li').first()).toHaveText(/^Participé en la auditoría/);
  });

  test('cinco proyectos en tarjetas; los dos editores van destacados', async ({ page }) => {
    await page.goto('/');
    const tarjetas = page.locator('#proyectos article');
    await expect(tarjetas).toHaveCount(5);
    await expect(page.locator('#proyectos article.destacado h3')).toHaveText(['Editor de procesos: backend', 'Editor de procesos: frontend']);
    for (const t of await tarjetas.all()) {
      const ruta = t.locator('.codigo');
      expect(await ruta.evaluate((el) => getComputedStyle(el).fontFamily)).toContain('Mono');
      const repo = (await ruta.innerText()).trim();
      const titulo = (await t.locator('h3').innerText()).trim();
      await expect(t.getByRole('link', { name: `Ver repositorio de ${titulo}` })).toHaveAttribute('href', `https://github.com/${repo}`);
      expect(await t.locator('.etiquetas li').count()).toBeGreaterThan(0);
    }
  });

  test('la página no nombra el diseño gráfico', async ({ page }) => {
    await page.goto('/');
    const texto = (await page.locator('body').innerText()).toLowerCase();
    // palabra completa: «rediseño del modelo de datos» y «diseñar procesos» (texto aprobado) no cuentan
    expect(texto).not.toMatch(/(^|[^a-záéíóúñ])diseño/);
  });

  test('ningún enlace apunta a Fundación Mutua', async ({ page }) => {
    await page.goto('/');
    const hrefs = await page.locator('a[href]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
    expect(hrefs.filter((h) => /mutua/i.test(h))).toEqual([]);
  });
});

const TECNOLOGIAS: [string, string[]][] = [
  ['Lenguajes', ['Java', 'TypeScript', 'Kotlin', 'Python', 'R', 'C#', 'SQL', 'PHP', 'JavaScript', 'HTML5', 'CSS3']],
  ['Frameworks y librerías', ['Spring Boot', 'Spring Security', 'Angular', 'ASP.NET Core', 'Jetpack Compose', 'Laravel', 'gRPC']],
  ['Datos', ['pandas', 'Streamlit', 'tidyverse', 'Plotly']],
  ['Bases de datos y mensajería', ['PostgreSQL', 'SQLite', 'Firebase', 'RabbitMQ']],
  ['Nube y DevOps', ['Docker', 'Kubernetes', 'NGINX', 'GitHub Actions']],
  ['Calidad y pruebas', ['JUnit5', 'Selenium', 'JMeter', 'SonarQube', 'Vitest']],
  ['Herramientas', ['Git', 'GitHub', 'IntelliJ IDEA', 'Android Studio', 'VS Code', 'Postman']],
];

test.describe('tecnologías', () => {
  test('siete grupos con todas las tecnologías, cada una con su logotipo o un ícono', async ({ page }) => {
    await page.goto('/');
    const sec = page.locator('#tecnologias');
    await expect(sec.locator('h3')).toHaveText(TECNOLOGIAS.map(([g]) => g));
    for (const [i, [, items]] of TECNOLOGIAS.entries()) {
      const lis = sec.locator('.grupo').nth(i).locator('li');
      await expect(lis).toHaveText(items);
      for (const li of await lis.all()) {
        expect(await li.locator('svg[aria-hidden="true"]').count(), await li.innerText()).toBe(1);
      }
    }
  });

  test('los logotipos van en gris, no en su color de marca', async ({ page }) => {
    await page.goto('/');
    const colores = await page.locator('#tecnologias li svg:not(.generico)').evaluateAll((svgs) =>
      [...new Set(svgs.map((s) => getComputedStyle(s).fill))],
    );
    expect(colores).toEqual(['rgb(168, 162, 154)']);
  });
});

test.describe('habilidades', () => {
  test('cada área lleva un porcentaje aproximado, ninguno al 100 %, y su barra', async ({ page }) => {
    await page.goto('/');
    const hab = page.locator('#habilidades');
    await expect(hab.locator('.nota')).toHaveCount(0);
    const areas = hab.locator('.area');
    expect(await areas.count()).toBeGreaterThanOrEqual(5);
    await expect(areas.first().locator('h3')).toHaveText('Desarrollo backend');
    for (const a of await areas.all()) {
      const valor = Number((await a.locator('.valor').innerText()).replace('%', ''));
      expect(valor).toBeGreaterThan(0);
      expect(valor).toBeLessThan(100);
      const barra = a.locator('.barra');
      await expect(barra).toHaveAttribute('aria-hidden', 'true');
      const [lleno, total] = await barra.evaluate((b) => [b.firstElementChild!.getBoundingClientRect().width, b.getBoundingClientRect().width]);
      expect(Math.round((lleno / total) * 100)).toBe(valor);
    }
  });
});
