// Grain du film nacré de la carte du portrait (Hero) : le masque qui donne au reflet irisé sa matière, au lieu d'un dégradé lisse.
// Une tuile raccordable de 256 px : un grain fin (1 à 2 px) sur une ondulation plus lente (8 et 24 px), comme un papier couché ou un film
// gaufré vu sous la lumière, et quelques éclats plus vifs, rares. La valeur est dans le canal alpha (blanc partout) : posé en masque, il
// découpe la nacre en grain. Sortie : src/assets/riso/foil-grain.webp (sans perte).
// Lancer : node tools/foil-grain.mjs
import sharp from 'sharp';

const N = 256;
const hash = (x, y, s) => {
  let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const smooth = (t) => t * t * (3 - 2 * t);
// bruit de valeur raccordable : le réseau boucle sur la tuile (N doit être un multiple de la période)
const vnoise = (x, y, period, s) => {
  const cells = N / period;
  const fx = x / period, fy = y / period;
  const xi = Math.floor(fx), yi = Math.floor(fy);
  const u = smooth(fx - xi), v = smooth(fy - yi);
  const g = (a, b) => hash(((a % cells) + cells) % cells, ((b % cells) + cells) % cells, s);
  const a = g(xi, yi), b = g(xi + 1, yi), c = g(xi, yi + 1), d = g(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};

const out = Buffer.alloc(N * N * 4);
for (let y = 0; y < N; y++) {
  for (let x = 0; x < N; x++) {
    const fine = 0.6 * hash(x, y, 1) + 0.4 * vnoise(x, y, 2, 2);
    const mid = vnoise(x, y, 8, 3);
    const slow = vnoise(x, y, 32, 4);
    let v = 0.66 * fine + 0.24 * mid + 0.1 * slow;
    // contraste : le grain se lit comme une matière, pas comme un voile
    v = Math.min(1, Math.max(0, (v - 0.32) / 0.5));
    // éclats : environ 1 point sur 180, plein
    if (hash(x, y, 9) > 0.9945) v = 1;
    const i = (y * N + x) * 4;
    out[i] = out[i + 1] = out[i + 2] = 255;
    out[i + 3] = Math.round(v * 255);
  }
}
await sharp(out, { raw: { width: N, height: N, channels: 4 } })
  .webp({ lossless: true })
  .toFile('src/assets/riso/foil-grain.webp');
console.log('src/assets/riso/foil-grain.webp');
