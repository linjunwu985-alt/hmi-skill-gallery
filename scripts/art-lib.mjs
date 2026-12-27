// SVG 绘制辅助函数（供 generate-art.mjs 使用）
export const W = 1200;
export const H = 800;
export const FONT =
  "Roboto, 'Helvetica Neue', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', Arial, sans-serif";
export const MONO = "ui-monospace, 'SF Mono', Menlo, Consolas, monospace";

export const esc = (s) =>
  String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const T = (x, y, text, o = {}) => {
  const {
    size = 14,
    fill = "#ffffff",
    weight = 500,
    anchor = "start",
    ls = 0,
    opacity = 1,
    mono = false,
    extra = "",
  } = o;
  return `<text x="${x}" y="${y}" font-family="${mono ? MONO : FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${ls}" opacity="${opacity}" ${extra}>${esc(text)}</text>`;
};

export const rr = (x, y, w, h, r, fill = "none", extra = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;

export const line = (x1, y1, x2, y2, stroke = "#ffffff", width = 1, extra = "") =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;

export const path = (d, fill = "none", extra = "") =>
  `<path d="${d}" fill="${fill}" ${extra}/>`;

export const circle = (cx, cy, r, fill = "none", extra = "") =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;

// 极坐标：角度从 12 点方向顺时针计算
export const polar = (cx, cy, r, deg) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
};

export const arcPath = (cx, cy, r, start, end) => {
  const [x1, y1] = polar(cx, cy, r, start);
  const [x2, y2] = polar(cx, cy, r, end);
  const large = Math.abs(end - start) > 180 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
};

// 以 (cx, cy) 为中心的胶囊标签
export const pill = (cx, cy, w, h, text, o = {}) => {
  const {
    fill = "rgba(255,255,255,0.07)",
    stroke = "rgba(255,255,255,0.18)",
    color = "#dfe6ff",
    size = 11,
    weight = 600,
    ls = 1.2,
    r = h / 2,
    mono = false,
  } = o;
  return (
    rr(cx - w / 2, cy - h / 2, w, h, r, fill, `stroke="${stroke}" stroke-width="1"`) +
    T(cx, cy + size * 0.36, text, { size, fill: color, weight, anchor: "middle", ls, mono })
  );
};

// 每张图版共用的背景、光晕与角标
export const frame = (id, { accent, accent2 = "#6c8bff", num, en, zh, bgA = "#070b17", bgB = "#0b1326", grid = true }) => `
<defs>
  <linearGradient id="${id}-bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${bgA}"/>
    <stop offset="1" stop-color="${bgB}"/>
  </linearGradient>
  <radialGradient id="${id}-glow" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="${accent}" stop-opacity="0.32"/>
    <stop offset="0.55" stop-color="${accent}" stop-opacity="0.08"/>
    <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="${id}-glow2" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="${accent2}" stop-opacity="0.26"/>
    <stop offset="0.6" stop-color="${accent2}" stop-opacity="0.05"/>
    <stop offset="1" stop-color="${accent2}" stop-opacity="0"/>
  </radialGradient>
  <pattern id="${id}-dots" width="30" height="30" patternUnits="userSpaceOnUse">
    <circle cx="1.2" cy="1.2" r="1.2" fill="#ffffff" opacity="0.075"/>
  </pattern>
  <filter id="${id}-blur" x="-60%" y="-60%" width="220%" height="220%">
    <feGaussianBlur stdDeviation="26"/>
  </filter>
  <filter id="${id}-blur-s" x="-80%" y="-80%" width="260%" height="260%">
    <feGaussianBlur stdDeviation="10"/>
  </filter>
  <filter id="${id}-noise" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>
    <feColorMatrix type="saturate" values="0"/>
  </filter>
</defs>
${rr(0, 0, W, H, 0, `url(#${id}-bg)`)}
${grid ? rr(0, 0, W, H, 0, `url(#${id}-dots)`) : ""}
<ellipse cx="930" cy="220" rx="440" ry="330" fill="url(#${id}-glow)"/>
<ellipse cx="220" cy="660" rx="420" ry="300" fill="url(#${id}-glow2)"/>
${rr(0, 0, W, H, 0, "#ffffff", `opacity="0.035" filter="url(#${id}-noise)"`)}
<g opacity="0.55">
  <path d="M44 62V44H62" fill="none" stroke="#ffffff" stroke-opacity="0.3" stroke-width="1.5"/>
  <path d="M1156 62V44H1138" fill="none" stroke="#ffffff" stroke-opacity="0.3" stroke-width="1.5"/>
  <path d="M44 738V756H62" fill="none" stroke="#ffffff" stroke-opacity="0.3" stroke-width="1.5"/>
  <path d="M1156 738V756H1138" fill="none" stroke="#ffffff" stroke-opacity="0.3" stroke-width="1.5"/>
</g>
<g>
  <circle cx="78" cy="56" r="4" fill="${accent}"/>
  <text x="92" y="60" font-family="${FONT}" font-size="11" font-weight="700" fill="#9fb0d8" letter-spacing="2.2">PLATE ${num} — ${esc(en)}</text>
  <text x="1128" y="60" font-family="${FONT}" font-size="10.5" font-weight="600" fill="#6f7ea6" letter-spacing="2" text-anchor="end">HMI SKILL ATLAS</text>
  <text x="78" y="752" font-family="${FONT}" font-size="10.5" font-weight="600" fill="#6f7ea6" letter-spacing="1.8">ORIGINAL ILLUSTRATION · 2026</text>
  <text x="1128" y="752" font-family="${FONT}" font-size="11" font-weight="600" fill="#8b9bc4" letter-spacing="1.6" text-anchor="end">${num} · ${esc(zh)}</text>
</g>`;

export const svgDoc = (inner, label) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(label)}">\n${inner}\n</svg>\n`;
