// Portrait « au bureau » (section « Qui suis-je » de l'accueil) : la même famille d'étalonnage que le portrait de la Hero, en plus léger.
// Recadrage : on retire le bord droit (une tasse coupée) et le coin bas droit (l'ordinateur portable et ses étiquettes) ; le clavier et
// le cadre calligraphié restent. Puis : courbe en S douce, mur blanc froid ramené vers le chaud du papier du site, ombres vers le bleu-vert,
// saturation un peu réduite, grain très fin (moins que l'ancien portrait), vignettage discret centré sur le visage (en haut à gauche).
// Usage : node tools/portrait-bureau.mjs <photo source>   →   src/assets/portrait-bureau.webp
import sharp from 'sharp';

const SRC = process.argv[2];
if (!SRC) throw new Error('Indiquez la photo source : node tools/portrait-bureau.mjs <fichier>');

// la source fait 1400 × 1431 : on garde x 0–1340, y 0–1300
const CROP = { left: 0, top: 0, width: 1340, height: 1300 };
const W = 1340, H = 1300;

const hash = (x, y, s = 0) => {
  let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

const { data } = await sharp(SRC)
  .extract(CROP)
  .clahe({ width: 128, height: 128, maxSlope: 2 })
  .sharpen({ sigma: 0.9, m1: 0.5, m2: 1.2 })
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const out = Buffer.alloc(W * H * 3);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 3;
    let r = data[i] / 255, g = data[i + 1] / 255, b = data[i + 2] / 255;
    const l0 = 0.2126 * r + 0.7152 * g + 0.0722 * b;

    const s = (v) => clamp(v + 0.12 * (v - 0.5) * (1 - Math.abs(2 * v - 1)) * 1.4 - 0.01);
    r = s(r); g = s(g); b = s(b);

    // hautes lumières (le mur blanc bleuté) vers le chaud ; ombres vers le bleu-vert
    const sh = Math.pow(1 - l0, 2), hi = Math.pow(l0, 2);
    r += -0.016 * sh + 0.03 * hi;
    g += 0.006 * sh + 0.012 * hi;
    b += 0.026 * sh - 0.03 * hi;

    const l1 = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    r = l1 + (r - l1) * 0.93; g = l1 + (g - l1) * 0.93; b = l1 + (b - l1) * 0.93;

    // grain très fin, plus présent dans les tons moyens
    const mid = 0.3 + 0.7 * 4 * l1 * (1 - l1);
    const grain = (hash(x, y, 3) - 0.5) * 0.06 * mid;
    r += grain; g += grain; b += grain;

    // vignettage discret, centré sur le visage (en haut à gauche)
    const d = Math.hypot((x / W - 0.35) / 0.8, (y / H - 0.35) / 0.8);
    const vig = 1 - 0.12 * ss(0.5, 1.1, d);
    out[i] = Math.round(clamp(r * vig) * 255);
    out[i + 1] = Math.round(clamp(g * vig) * 255);
    out[i + 2] = Math.round(clamp(b * vig) * 255);
  }
}

const info = await sharp(out, { raw: { width: W, height: H, channels: 3 } })
  .webp({ quality: 82, effort: 5 })
  .toFile(new URL('../src/assets/portrait-bureau.webp', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
console.log('portrait-bureau', info.width, info.height, Math.round(info.size / 1024) + ' Ko');
