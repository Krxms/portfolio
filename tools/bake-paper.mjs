// Cuit le grain du papier dans une tuile opaque : la tuile grain.webp fusionnée en lumière douce (soft-light) sur la couleur --paper,
// exactement comme le faisait le navigateur (background-blend-mode), mais une fois pour toutes. Le fond de la page n'a plus de mélange à
// recalculer quand elle est redessinée (défilement). À relancer si grain.webp ou --paper changent :  node tools/bake-paper.mjs
import sharp from 'sharp';

const PAPER = [0xf5, 0xf3, 0xea];
const { data, info } = await sharp('src/assets/riso/grain.webp').ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const out = Buffer.alloc(info.width * info.height * 3);
// soft-light (Compositing and Blending Level 1), B = fond (papier), S = source (grain)
const D = (b) => (b <= 0.25 ? ((16 * b - 12) * b + 4) * b : Math.sqrt(b));
const soft = (b, s) => (s <= 0.5 ? b - (1 - 2 * s) * b * (1 - b) : b + (2 * s - 1) * (D(b) - b));
for (let i = 0, o = 0; i < data.length; i += 4, o += 3) {
  const a = data[i + 3] / 255;
  for (let c = 0; c < 3; c++) {
    const b = PAPER[c] / 255;
    const s = data[i + c] / 255;
    out[o + c] = Math.round(((1 - a) * b + a * soft(b, s)) * 255);
  }
}
await sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } }).webp({ lossless: true }).toFile('src/assets/riso/paper.webp');
console.log('src/assets/riso/paper.webp');
