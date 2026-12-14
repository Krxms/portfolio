// Masque des reflets de la carte du portrait (Hero) : le moucheté de grès de la carte (stoneware@2x.webp), mêmes points au même endroit,
// mais en blanc et à l'opacité renforcée. Posé à 512 px comme le fond de la carte, il fait s'iriser les mouchetures elles-mêmes au survol
// (Hero.css, .hc-holo). Sortie : src/assets/riso/stoneware-glint.webp (1024 px, sans perte).
// Lancer : node tools/stoneware-glint.mjs
import sharp from 'sharp';

const GAIN = 3.2;
const src = sharp('src/assets/riso/stoneware@2x.webp').ensureAlpha();
const { data, info } = await src.raw().toBuffer({ resolveWithObject: true });
const out = Buffer.alloc(data.length);
for (let i = 0; i < data.length; i += 4) {
  out[i] = out[i + 1] = out[i + 2] = 255;
  out[i + 3] = Math.min(255, Math.round(data[i + 3] * GAIN));
}
await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
  .webp({ lossless: true })
  .toFile('src/assets/riso/stoneware-glint.webp');
console.log('src/assets/riso/stoneware-glint.webp');
