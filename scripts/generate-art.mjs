// 生成 10 张原创 SVG 主视觉到 assets/art/
// 用法：node scripts/generate-art.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { plateCluster, plateCenterDisplay, plateHud, plateMultiScreen, plateMotion } from "./plates-a.mjs";
import { plateDesignSystem, plateVoice, plateAdas, plateNavigation, plateResearch } from "./plates-b.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "assets/art");
fs.mkdirSync(outDir, { recursive: true });

const PLATES = [
  ["cluster", plateCluster],
  ["center-display", plateCenterDisplay],
  ["hud", plateHud],
  ["multi-screen", plateMultiScreen],
  ["motion", plateMotion],
  ["design-system", plateDesignSystem],
  ["voice", plateVoice],
  ["adas", plateAdas],
  ["navigation", plateNavigation],
  ["research", plateResearch],
];

for (const [slug, draw] of PLATES) {
  const svg = draw();
  const file = path.join(outDir, `${slug}.svg`);
  fs.writeFileSync(file, svg);
  console.log(`${slug}.svg  ${(Buffer.byteLength(svg) / 1024).toFixed(1)} KB`);
}
