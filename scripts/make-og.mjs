// Makes public/og.png, the picture that a link to the site shows on social networks. The file
// is committed, so a build does not need the fonts. It uses three screenshots of public/screenshots.
// Make it again after a change to them, and look at the picture before you commit:
//
//   pnpm run og

import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = new URL("..", import.meta.url);
const shots = ["photo", "mermaid", "docx"];

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0b1220"/>
  <text x="80" y="170" font-family="DejaVu Sans Mono, monospace" font-size="110" font-weight="700" fill="#e7ecf5">iv</text>
  <text x="80" y="250" font-family="DejaVu Sans, sans-serif" font-size="38" font-weight="700" fill="#e7ecf5">Draw images, documents, diagrams and video</text>
  <text x="80" y="300" font-family="DejaVu Sans, sans-serif" font-size="38" font-weight="700" fill="#e7ecf5">in the terminal</text>
  <text x="80" y="350" font-family="DejaVu Sans, sans-serif" font-size="26" fill="#9aa7bf">Kitty, iTerm and Sixel graphics. Linux, macOS and Windows.</text>
  <text x="1120" y="110" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-size="30" fill="#2aa6c4">iv.xoxo.sh</text>
</svg>`;

const layers = [];
for (const [i, name] of shots.entries()) {
  const input = await sharp(fileURLToPath(new URL(`public/screenshots/${name}.png`, root)))
    .resize({ width: 330, height: 200, fit: "cover", position: "top" })
    .png()
    .toBuffer();
  layers.push({ input, left: 80 + i * 350, top: 390 });
}

const png = await sharp(Buffer.from(svg)).composite(layers).png({ compressionLevel: 9 }).toBuffer();
await writeFile(new URL("public/og.png", root), png);
console.log(`public/og.png: ${png.length} bytes`);
