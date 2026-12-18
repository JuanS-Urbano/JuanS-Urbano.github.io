// Prepara la foto de Juan para «Sobre mí»: recorte vertical 4:5 desde arriba y tamaño web.
// El color se conserva: el filtro cobre se aplica con CSS y se quita al pasar el mouse.
// Uso: node scripts/foto.mjs <foto-original> [salida]
// Salida por defecto: src/assets/foto-juan.jpg
import sharp from 'sharp';

const [entrada, salida = 'src/assets/foto-juan.jpg'] = process.argv.slice(2);
if (!entrada) {
  console.error('Uso: node scripts/foto.mjs <foto-original> [salida]');
  process.exit(1);
}
const imagen = sharp(entrada).rotate();
const { width, height } = await imagen.metadata();
// 4:5 alineado arriba y centrado: deja fuera el borde inferior (mesa y marcas en la esquina).
const ancho = Math.round(width * 0.94);
const alto = Math.min(height, Math.round((ancho * 5) / 4));
await imagen
  .extract({ left: Math.round((width - ancho) / 2), top: 0, width: ancho, height: alto })
  .resize({ width: 640, height: 800 })
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(salida);
console.log(`Foto guardada en ${salida}`);
