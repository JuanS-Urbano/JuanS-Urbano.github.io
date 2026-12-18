import type { Page } from '@playwright/test';

export type Fallo = { texto: string; razon: number; minimo: number; scroll: number };

/**
 * Mide el contraste de cada texto visible en la ventana contra el fondo
 * efectivo que tiene detrás (el primer ancestro con fondo opaco).
 * Devuelve los que no alcanzan 4.5:1 (o 3:1 si miden 24 px o más).
 */
export function fallosDeContraste(page: Page): Promise<Fallo[]> {
  return page.evaluate(() => {
    const lienzo = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
    const rgba = (c: string) => {
      lienzo.clearRect(0, 0, 1, 1);
      lienzo.fillStyle = '#000';
      lienzo.fillStyle = c;
      lienzo.fillRect(0, 0, 1, 1);
      return Array.from(lienzo.getImageData(0, 0, 1, 1).data);
    };
    const lum = ([r, g, b]: number[]) => {
      const l = [r, g, b].map((v) => {
        const s = v / 255;
        return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2];
    };
    // Compone las capas semitransparentes (p. ej. un tinte al 12 %) sobre el primer fondo opaco.
    const fondoDe = (el: Element | null): number[] => {
      const capas: number[][] = [];
      let base: number[] | null = null;
      for (let n = el; n && !base; n = n.parentElement) {
        const c = rgba(getComputedStyle(n).backgroundColor || 'transparent');
        if (c[3] === 255) base = c;
        else if (c[3] > 0) capas.push(c);
      }
      base ??= rgba(getComputedStyle(document.documentElement).backgroundColor || '#fff');
      return capas.reverse().reduce((abajo, [r, g, b, a]) => {
        const t = a / 255;
        return [r * t + abajo[0] * (1 - t), g * t + abajo[1] * (1 - t), b * t + abajo[2] * (1 - t), 255];
      }, base);
    };
    const fallos: { texto: string; razon: number; minimo: number; scroll: number }[] = [];
    const sel = 'h1, h2, h3, p, a, li, dt, dd, span, button';
    for (const el of Array.from(document.querySelectorAll(sel))) {
      const propio = Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent!.trim());
      if (!propio) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0 || r.bottom < 0 || r.top > innerHeight) continue;
      const cs = getComputedStyle(el);
      if (cs.visibility === 'hidden') continue;
      let oculto = false;
      for (let n: Element | null = el; n; n = n.parentElement) {
        if (getComputedStyle(n).opacity === '0') oculto = true;
      }
      if (oculto) continue;
      const a = lum(rgba(cs.color));
      const b = lum(fondoDe(el));
      const razon = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      const minimo = parseFloat(cs.fontSize) >= 24 ? 3 : 4.5;
      if (razon < minimo) fallos.push({ texto: el.textContent!.trim().slice(0, 40), razon, minimo, scroll: scrollY });
    }
    return fallos;
  });
}
