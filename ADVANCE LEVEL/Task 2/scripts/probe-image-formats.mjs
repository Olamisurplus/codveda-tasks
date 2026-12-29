#!/usr/bin/env node
/**
 * Evidence for the "modern formats where appropriate" decision.
 *
 * Rasterises the shipped product artwork to WebP/AVIF/PNG at two widths and
 * prints the byte cost next to the original SVG. The artwork is vector line art
 * (400 × 400 viewBox, 914–1494 B each), so every raster encoding is larger; the
 * storefront therefore keeps SVG and exposes `<picture>`/`sources` support in
 * ProductImage for catalogues that really do ship photographs.
 *
 * Needs `sharp` (not a project dependency — install it in a scratch directory
 * and run with NODE_PATH pointing at it, or `npm i sharp` there and copy this
 * script over).
 *
 *   node scripts/probe-image-formats.mjs > optimized/image-format-probe.txt
 */
import { readFile, stat } from "node:fs/promises";
import { basename, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = resolve(HERE, "..", "app", "src", "assets", "products");
const files = ["phone-front.svg", "laptop.svg", "headphones.svg", "watch.svg"];
const formats = [
  ["webp", { quality: 80 }],
  ["avif", { quality: 55 }],
  ["png", {}],
];

for (const file of files) {
  const svg = await readFile(`${SRC}/${file}`);
  const svgBytes = (await stat(`${SRC}/${file}`)).size;
  for (const size of [400, 800]) {
    const row = [];
    for (const [format, options] of formats) {
      const buffer = await sharp(svg, { density: 384 })
        .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
        [format](options)
        .toBuffer();
      row.push(`${format} ${String(buffer.length).padStart(6)} B (${(buffer.length / svgBytes).toFixed(1)}×)`);
    }
    console.log(`${file.padEnd(16)} ${String(size).padStart(4)}px  ${row.join("  ·  ")}  ·  svg ${svgBytes} B`);
  }
}
console.log(`\n${basename(files[0])} and friends are vector line art: rasterising always costs more bytes.`);
