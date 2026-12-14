// Écrit src/styles/textures.css : les petites textures des panneaux bleus (--grain-soft, --speck, --flecks), en fichiers (une tuile par
// résolution d'écran). Elles étaient intégrées au CSS en base 64 (54 Ko dans la feuille commune, qui bloque le premier affichage, sur chaque page,
// et téléchargées pour rien sur les écrans denses, qui affichent les fichiers @2x) : ce sont maintenant des fichiers mis en cache, et le grain
// des boutons du premier écran est préchargé (BaseLayout.astro).
// À relancer si la liste change :  node tools/inline-textures.mjs
import { writeFile } from 'node:fs/promises';

const textures = [
  ['--grain-soft', 'src/assets/riso/grain-soft.webp', 'image/webp'],
  ['--speck', 'src/assets/riso/speck.png', 'image/png'],
  ['--flecks', 'src/assets/riso/flecks.webp', 'image/webp'],
];

let css = '/* Généré par tools/inline-textures.mjs : ne pas modifier à la main. */\n:root {\n';
for (const [name, file] of textures) css += `  ${name}: url('${file.replace('src/assets', '../assets')}');\n`;
css += '}\n';
// écrans denses (téléphones, Retina) : les mêmes tuiles à double résolution (fichiers @2x, chargés seulement là) ; les variables gardent leur nom
css += '@media (min-resolution: 1.5dppx) {\n  :root {\n';
for (const [name, file] of textures) css += `    ${name}: url('${file.replace(/(\.[a-z]+)$/, '@2x$1').replace('src/assets', '../assets')}');\n`;
css += '  }\n}\n';
await writeFile('src/styles/textures.css', css);
console.log(`src/styles/textures.css : ${textures.length} textures`);
