// Conversión de color y contraste WCAG.
// OKLab según Björn Ottosson; luminancia WCAG 2.x sobre el sRGB de 8 bits que
// pinta el navegador. Mismas fórmulas que docs/tools/contraste.py.

export type Oklch = { l: number; c: number; h: number };
type Lab = [number, number, number];
type Rgb = [number, number, number];

const linealASrgb8 = (c: number): number => {
  const v = Math.min(1, Math.max(0, c));
  const s = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
  return Math.round(s * 255);
};

const srgb8ALineal = (v: number): number => {
  const s = v / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

const labALineal = ([L, a, b]: Lab): Rgb => {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
};

const linealALab = ([r, g, b]: Rgb): Lab => {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
};

const hexARgb8 = (hex: string): Rgb => {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as Rgb;
};

const linealAHex = (rgb: Rgb): string =>
  '#' + rgb.map((c) => linealASrgb8(c).toString(16).padStart(2, '0')).join('').toUpperCase();

export function oklchAHex({ l, c, h }: Oklch): string {
  const r = (h * Math.PI) / 180;
  return linealAHex(labALineal([l, c * Math.cos(r), c * Math.sin(r)]));
}

export function mezclaOklab(a: string, b: string, t: number): string {
  if (t <= 0) return a.toUpperCase();
  if (t >= 1) return b.toUpperCase();
  const la = linealALab(hexARgb8(a).map(srgb8ALineal) as Rgb);
  const lb = linealALab(hexARgb8(b).map(srgb8ALineal) as Rgb);
  const mezcla = la.map((x, i) => x + (lb[i] - x) * t) as Lab;
  return linealAHex(labALineal(mezcla));
}

const luminancia = (hex: string): number => {
  const [r, g, b] = hexARgb8(hex).map(srgb8ALineal);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export function contraste(a: string, b: string): number {
  const la = luminancia(a);
  const lb = luminancia(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
