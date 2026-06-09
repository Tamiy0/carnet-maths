/**
 * Genere les icones PWA (PNG) a partir d'un logo SVG vectoriel.
 * Logo : trois barres laiton ascendantes (les 3 modes) sur fond encre de nuit.
 * Lance via : npm run icons   (necessite sharp en devDependency).
 */
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const BG = "#13161E";
const BRASS = "#D8A94E";

// Trois barres bas-alignees, hauteurs croissantes (modes I, II, III).
const bars = [
  { x: 150, h: 120 },
  { x: 229, h: 168 },
  { x: 308, h: 216 },
];
const baseY = 372;
const barW = 54;

const svg = `<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" rx="0" fill="${BG}"/>
  ${bars
    .map((b) => `<rect x="${b.x}" y="${baseY - b.h}" width="${barW}" height="${b.h}" rx="16" fill="${BRASS}"/>`)
    .join("\n  ")}
</svg>`;

const targets = [
  ["public/icons/icon-192.png", 192],
  ["public/icons/icon-512.png", 512],
  ["public/icons/icon-512-maskable.png", 512], // fond pleine page => safe en maskable
  ["public/icons/apple-touch-icon.png", 180],
];

await mkdir(resolve(root, "public/icons"), { recursive: true });
await writeFile(resolve(root, "public/favicon.svg"), svg);

const buf = Buffer.from(svg);
for (const [rel, size] of targets) {
  await sharp(buf).resize(size, size).png().toFile(resolve(root, rel));
  console.log("ecrit", rel, `${size}x${size}`);
}
console.log("icones generees.");
