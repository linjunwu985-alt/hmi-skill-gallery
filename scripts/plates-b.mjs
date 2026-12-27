// 图版 06–10：设计系统 / 语音 / 辅助驾驶 / 导航 / 研究
import { T, rr, line, path, circle, arcPath, pill, frame, svgDoc } from "./art-lib.mjs";

/* ------------------------------------------------------------------ */
/* 06 · 设计系统 DESIGN SYSTEM                                         */
/* ------------------------------------------------------------------ */
export function plateDesignSystem() {
  const id = "p6";
  const accent = "#fbbf24";
  const blue = "#6c8bff";

  const glyphs = [
    // home
    `M-15 1 L0 -14 L15 1 M-10 -2 V14 H10 V-2`,
    // pin
    `M0 -15 C-8 -15 -13 -9 -13 -2.5 C-13 6 0 15 0 15 C0 15 13 6 13 -2.5 C13 -9 8 -15 0 -15 Z M0 -6 A4 4 0 1 0 0 2 A4 4 0 1 0 0 -6`,
    // music
    `M-5 9 V-12 L11 -15 V7 M-9 9 A4 4 0 1 0 -1 9 A4 4 0 1 0 -9 9 M7 7 A4 4 0 1 0 15 7 A4 4 0 1 0 7 7`,
    // phone
    `M-8 -14 H8 A4 4 0 0 1 12 -10 V10 A4 4 0 0 1 8 14 H-8 A4 4 0 0 1 -12 10 V-10 A4 4 0 0 1 -8 -14 Z M-2 9 H2`,
    // seat
    `M-8 -14 H-1 A5 5 0 0 1 4 -9 V2 H-8 M-8 2 H11 V10 M-8 -14 V12`,
    // climate
    `M0 -14 V14 M-12 -7 L12 7 M-12 7 L12 -7 M-4 -10 L0 -14 L4 -10 M-4 10 L0 14 L4 10 M-10 -2 L-12 -7 L-7 -6 M10 2 L12 7 L7 6`,
    // battery bolt
    `M-15 -8 H11 A4 4 0 0 1 15 -4 V4 A4 4 0 0 1 11 8 H-15 A3 3 0 0 1 -18 5 V-5 A3 3 0 0 1 -15 -8 Z M11 0 H14 M-8 -4 L-2 -4 L-4 0 L1 0 L-4 5 L-2 1 L-6 1 Z`,
    // gear
    `M0 -6 A6 6 0 1 0 0 6 A6 6 0 1 0 0 -6 M0 -14 V-8 M0 8 V14 M-14 0 H-8 M8 0 H14 M-10 -10 L-6 -6 M6 6 L10 10 M-10 10 L-6 6 M6 -6 L10 -10`,
    // volume
    `M-15 -5 H-8 L1 -13 V13 L-8 5 H-15 Z M6 -5 C9 -2 9 2 6 5 M10 -9 C15 -4 15 4 10 9`,
    // bluetooth
    `M-6 -13 V13 L7 3 L-8 -4 L7 -13 L-6 -2`,
    // car
    `M-15 5 L-12 -5 C-11 -8 -9 -9 -6 -9 H6 C9 -9 11 -8 12 -5 L15 5 M-15 5 V11 H-9 V8 H9 V11 H15 V5 M-11 0 H11 M-8 5 H-5 M5 5 H8`,
    // warning
    `M0 -14 L15 12 H-15 Z M0 -2 V5 M0 9 V9.5`,
  ];

  const tiles = glyphs
    .map((g, i) => {
      const col = i % 4;
      const rowIdx = Math.floor(i / 4);
      const x = 112 + col * 117;
      const y = 164 + rowIdx * 117;
      const hot = i === 2 || i === 6;
      return `<g>
        <rect x="${x}" y="${y}" width="105" height="105" rx="26" fill="${hot ? "rgba(251,191,36,0.1)" : "rgba(255,255,255,0.035)"}" stroke="${hot ? "rgba(251,191,36,0.55)" : "#26386a"}" stroke-width="1.3"/>
        <g transform="translate(${x + 52.5},${y + 52.5})" fill="none" stroke="${hot ? "#fcd34d" : "#bfd0f7"}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${g}"/></g>
      </g>`;
    })
    .join("");

  const typeRows = [
    { label: "Display / 44", sample: "12:48", size: 26, weight: 600 },
    { label: "Title / 28", sample: "仪表与中控", size: 19, weight: 600 },
    { label: "Body / 16", sample: "常用入口放在手指够得到的地方", size: 13.5, weight: 400 },
    { label: "Caption / 12", sample: "CAPTION · 说明文字", size: 10.5, weight: 500 },
  ];

  const swatches = [
    ["#2338c9", "#2338C9"],
    ["#6c8bff", "#6C8BFF"],
    ["#38bdf8", "#38BDF8"],
    ["#2dd4bf", "#2DD4BF"],
    ["#fbbf24", "#FBBF24"],
    ["#fb7185", "#FB7185"],
  ];

  return svgDoc(
    `
${frame(id, { accent, accent2: blue, num: "06", en: "DESIGN SYSTEM", zh: "设计系统", bgA: "#080b15", bgB: "#0c1120" })}
<defs>
  <linearGradient id="${id}-card" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0f1729"/><stop offset="1" stop-color="#0a101e"/>
  </linearGradient>
  <linearGradient id="${id}-btn" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#fcd34d"/><stop offset="1" stop-color="#f59e0b"/>
  </linearGradient>
</defs>

<!-- A. 图标网格 -->
<rect x="80" y="104" width="520" height="436" rx="28" fill="url(#${id}-card)" stroke="#24345c" stroke-width="1.5"/>
${T(108, 142, "ICON SET · 图标网格", { size: 10.5, fill: "#8398c4", ls: 2, weight: 700 })}
${T(572, 142, "24px GRID · 2px STROKE", { size: 9.5, fill: "#64789f", ls: 1.2, anchor: "end", weight: 600 })}
${tiles}
${T(112, 524, "GRID 24 · STROKE 2 · RADIUS 3 · 统一隐喻优先", { size: 10, fill: "#6f83b5", ls: 1.2 })}

<!-- B. 字阶 -->
<rect x="620" y="104" width="500" height="222" rx="28" fill="url(#${id}-card)" stroke="#24345c" stroke-width="1.5"/>
${T(648, 142, "TYPE SCALE · 字阶", { size: 10.5, fill: "#8398c4", ls: 2, weight: 700 })}
${T(668, 258, "Aa", { size: 108, weight: 700, fill: "#f2f6ff", ls: -4 })}
${line(668, 284, 778, 284, "#31446f", 1, 'stroke-dasharray="3 4"')}
${typeRows
  .map((r, i) => {
    const y = 168 + i * 38;
    return `${T(820, y, r.label, { size: 9.5, fill: "#6f83b5", ls: 1.2, weight: 600 })}${T(1092, y + 2, r.sample, { size: r.size, weight: r.weight, fill: i === 0 ? "#fbbf24" : "#dfe7fb", anchor: "end" })}${line(820, y + 11, 1092, y + 11, "#1c2a4a", 1)}`;
  })
  .join("")}

<!-- C. 色彩令牌 -->
<rect x="620" y="342" width="500" height="198" rx="28" fill="url(#${id}-card)" stroke="#24345c" stroke-width="1.5"/>
${T(648, 380, "COLOR TOKENS · 色彩", { size: 10.5, fill: "#8398c4", ls: 2, weight: 700 })}
${swatches
  .map(([c, hex], i) => {
    const x = 652 + i * 74;
    return `<rect x="${x}" y="400" width="54" height="54" rx="16" fill="${c}" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>${T(x + 27, 476, hex, { size: 8.5, fill: "#8094c4", anchor: "middle", mono: true })}`;
  })
  .join("")}
${[
  ["SUCCESS", "#2dd4bf"],
  ["WARNING", "#fbbf24"],
  ["DANGER", "#fb7185"],
  ["INFO", "#6c8bff"],
].map(([name, c], i) => {
  const x = 652 + i * 112;
  return circle(x + 5, 506, 4, c) + T(x + 16, 510, name, { size: 9, fill: "#93a6d0", ls: 1.2, weight: 600 });
}).join("")}

<!-- D. 组件状态 -->
<rect x="80" y="556" width="1040" height="150" rx="28" fill="url(#${id}-card)" stroke="#24345c" stroke-width="1.5"/>
${T(108, 592, "STATES & SPACING · 组件状态与间距", { size: 10.5, fill: "#8398c4", ls: 2, weight: 700 })}
${pill(170, 634, 108, 38, "Default", { fill: "#eef3ff", stroke: "transparent", color: "#0b1226", size: 12.5, ls: 0.2, weight: 600 })}
${pill(292, 634, 108, 38, "Pressed", { fill: "#fbbf24", stroke: "transparent", color: "#1c1404", size: 12.5, ls: 0.2, weight: 700 })}
<rect x="358" y="615" width="116" height="38" rx="19" fill="rgba(108,139,255,0.12)" stroke="rgba(108,139,255,0.55)" stroke-width="1.2"/>
${[0, 1, 2].map((i) => circle(392 + i * 20, 634, 3.6, "#9db4ff", `opacity="${1 - i * 0.25}"`)).join("")}
${pill(538, 634, 112, 38, "Disabled", { fill: "rgba(255,255,255,0.05)", stroke: "rgba(255,255,255,0.09)", color: "#5c6b91", size: 12.5, ls: 0.2 })}
${line(626, 608, 626, 690, "#1f2d4e", 1)}
<!-- 开关 -->
<rect x="654" y="617" width="68" height="34" rx="17" fill="rgba(52,211,153,0.16)" stroke="#2dd4bf" stroke-width="1.5"/>
${circle(705, 634, 12, "#ecfdf5")}
<!-- 滑块 -->
${line(750, 634, 900, 634, "#26375f", 6, 'stroke-linecap="round"')}
${line(750, 634, 838, 634, "#fbbf24", 6, 'stroke-linecap="round"')}
${circle(838, 634, 10, "#0f1729", 'stroke="#fbbf24" stroke-width="3"')}
${line(930, 608, 930, 690, "#1f2d4e", 1)}
<!-- 圆角示例 -->
${[8, 14, 22].map((r, i) => rr(954 + i * 52, 612, 42, 42, r, "rgba(251,191,36,0.08)", 'stroke="rgba(251,191,36,0.5)" stroke-width="1.3"')).join("")}
${[8, 14, 22].map((r, i) => T(975 + i * 52, 678, `R${r}`, { size: 8.5, fill: "#8094c4", anchor: "middle", mono: true })).join("")}
<!-- 间距标尺 -->
${[4, 8, 12, 16, 24, 32].map((w, i) => {
  const x = 108 + [0, 44, 92, 148, 212, 284][i];
  return rr(x, 676 - 8, w, 8, 3, "rgba(108,139,255,0.65)") + T(x + w + 6, 680, String(w), { size: 8.5, fill: "#6f83b5", mono: true });
}).join("")}
${T(1120, 592, "8pt GRID", { size: 9.5, fill: "#64789f", ls: 1.4, anchor: "end", weight: 600 })}
`,
    "设计系统原创插画：图标网格、字阶、色彩令牌与组件状态",
  );
}

/* ------------------------------------------------------------------ */
/* 07 · 语音 VOICE & MULTIMODAL                                        */
/* ------------------------------------------------------------------ */
export function plateVoice() {
  const id = "p7";
  const accent = "#c084fc";
  const blue = "#6c8bff";
  const cyan = "#38bdf8";
  const ox = 348,
    oy = 392;

  // 环形声波刻度
  let ring = "";
  for (let i = 0; i < 84; i++) {
    const ang = i * (360 / 84);
    const wave = Math.abs(Math.sin(i * 0.42) * 0.55 + Math.sin(i * 0.17 + 1.2) * 0.45);
    const len = 8 + wave * 34;
    const [x1, y1] = polarLocal(ox, oy, 148, ang);
    const [x2, y2] = polarLocal(ox, oy, 148 + len, ang);
    const col = i % 9 === 0 ? cyan : i % 3 === 0 ? "#e9d5ff" : accent;
    ring += line(x1, y1, x2, y2, col, 2.4, `stroke-linecap="round" opacity="${0.35 + wave * 0.6}"`);
  }

  const bars = Array.from({ length: 40 }, (_, i) => {
    const h = 6 + Math.abs(Math.sin(i * 0.5) * 30 + Math.sin(i * 0.23 + 0.8) * 16);
    return rr(148 + i * 10.4, 656 - h, 5.2, h, 2.6, i < 26 ? "url(#p7-wave)" : "#33436f", `opacity="${i < 26 ? 0.95 : 0.55}"`);
  }).join("");

  const tiles = [
    { label: "MIC · 说", sub: "语音输入", kind: "mic" },
    { label: "SCREEN · 看", sub: "屏幕高亮确认", kind: "screen" },
    { label: "STEERING · 按", sub: "方向盘按键兜底", kind: "wheel" },
  ];

  const tileGlyph = (kind, cx, cy) => {
    if (kind === "mic")
      return `<rect x="${cx - 10}" y="${cy - 24}" width="20" height="30" rx="10" fill="none" stroke="#e9d5ff" stroke-width="2.4"/><path d="M ${cx - 18} ${cy - 4} C ${cx - 18} ${cy + 12} ${cx + 18} ${cy + 12} ${cx + 18} ${cy - 4} M ${cx} ${cy + 13} V ${cy + 24} M ${cx - 8} ${cy + 24} H ${cx + 8}" fill="none" stroke="#e9d5ff" stroke-width="2.4" stroke-linecap="round"/>`;
    if (kind === "screen")
      return `<rect x="${cx - 26}" y="${cy - 20}" width="52" height="34" rx="8" fill="none" stroke="#e9d5ff" stroke-width="2.4"/><path d="M ${cx - 12} ${cy + 24} H ${cx + 12}" stroke="#e9d5ff" stroke-width="2.4" stroke-linecap="round"/><rect x="${cx - 14}" y="${cy - 12}" width="28" height="8" rx="4" fill="#c084fc"/>`;
    return `<circle cx="${cx}" cy="${cy}" r="24" fill="none" stroke="#e9d5ff" stroke-width="2.4"/><circle cx="${cx}" cy="${cy}" r="6" fill="none" stroke="#e9d5ff" stroke-width="2.4"/><path d="M ${cx - 22} ${cy} H ${cx - 8} M ${cx + 8} ${cy} H ${cx + 22}" stroke="#e9d5ff" stroke-width="2.4" stroke-linecap="round"/>`;
  };

  return svgDoc(
    `
${frame(id, { accent, accent2: blue, num: "07", en: "VOICE & MULTIMODAL", zh: "语音", bgA: "#080916", bgB: "#0e1029" })}
<defs>
  <radialGradient id="${id}-orb" cx="0.4" cy="0.34" r="0.72">
    <stop offset="0" stop-color="#f5e8ff"/>
    <stop offset="0.3" stop-color="#c084fc"/>
    <stop offset="0.72" stop-color="#6c5ce7"/>
    <stop offset="1" stop-color="#2338c9"/>
  </radialGradient>
  <radialGradient id="${id}-halo" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#c084fc" stop-opacity="0.5"/>
    <stop offset="0.55" stop-color="#6c8bff" stop-opacity="0.16"/>
    <stop offset="1" stop-color="#6c8bff" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="${id}-wave" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#c084fc"/><stop offset="0.55" stop-color="#818cf8"/><stop offset="1" stop-color="#38bdf8"/>
  </linearGradient>
  <linearGradient id="${id}-card" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#131a38"/><stop offset="1" stop-color="#0d1228"/>
  </linearGradient>
  <linearGradient id="${id}-btn" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#c084fc"/><stop offset="1" stop-color="#818cf8"/>
  </linearGradient>
</defs>

<!-- 语音光环 -->
<circle cx="${ox}" cy="${oy}" r="250" fill="url(#${id}-halo)"/>
${circle(ox, oy, 196, "none", 'stroke="rgba(192,132,252,0.18)" stroke-width="1.2"')}
${circle(ox, oy, 176, "none", 'stroke="rgba(192,132,252,0.32)" stroke-width="1.6" stroke-dasharray="2 9"')}
${ring}
${circle(ox, oy, 96, "none", 'stroke="rgba(233,213,255,0.3)" stroke-width="1.5"')}
${circle(ox, oy, 78, "#c084fc", 'opacity="0.35" filter="url(#p7-blur-s)"')}
${circle(ox, oy, 66, `url(#${id}-orb)`, 'stroke="rgba(255,255,255,0.45)" stroke-width="2"')}
<ellipse cx="${ox - 20}" cy="${oy - 24}" rx="22" ry="14" fill="#ffffff" opacity="0.32" transform="rotate(-24 ${ox - 20} ${oy - 24})"/>
<!-- 表情 -->
<ellipse cx="${ox - 21}" cy="${oy - 6}" rx="5" ry="8" fill="#ffffff"/>
<ellipse cx="${ox + 21}" cy="${oy - 6}" rx="5" ry="8" fill="#ffffff"/>
<path d="M ${ox - 16} ${oy + 16} Q ${ox} ${oy + 30} ${ox + 16} ${oy + 16}" fill="none" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round"/>
<!-- 小星点 -->
${circle(ox - 128, oy - 132, 4, "#e9d5ff", 'opacity="0.8"')}
${circle(ox + 150, oy - 72, 3, "#7dd3fc", 'opacity="0.8"')}
${circle(ox + 112, oy + 138, 2.5, "#e9d5ff", 'opacity="0.6"')}
${T(ox, 700, "LISTENING · 正在聆听", { size: 11, fill: "#b9a7e8", anchor: "middle", ls: 2.2, weight: 700 })}
${bars}

<!-- 对话流 -->
<rect x="640" y="112" width="480" height="112" rx="28" fill="url(#${id}-card)" stroke="#2c3b6e" stroke-width="1.5"/>
${rr(640, 140, 5, 56, 2.5, accent)}
${T(672, 148, "YOU · 09:41", { size: 10, fill: "#8496c2", ls: 2, weight: 700 })}
${T(672, 194, "「把主驾空调调到 24 度」", { size: 25, weight: 500, fill: "#f2f6ff" })}

<!-- 状态机 -->
<g fill="none" stroke="#3a4a7e" stroke-width="1.6">
  <path d="M 790 286 H 820" stroke-dasharray="2 5"/>
  <path d="M 976 286 H 1002" stroke-dasharray="2 5"/>
</g>
${pill(728, 286, 130, 34, "LISTENING", { fill: "rgba(255,255,255,0.04)", stroke: "rgba(255,255,255,0.14)", color: "#8899c4", size: 10.5, ls: 1.6 })}
${pill(898, 286, 142, 34, "THINKING", { fill: "rgba(192,132,252,0.2)", stroke: "rgba(192,132,252,0.75)", color: "#edd9ff", size: 10.5, ls: 1.6 })}
${[0, 1, 2].map((i) => circle(870 + i * 14, 316, 3.2, "#c084fc", `opacity="${0.95 - i * 0.28}"`)).join("")}
${pill(1062, 286, 112, 34, "ACTING", { fill: "rgba(255,255,255,0.04)", stroke: "rgba(255,255,255,0.14)", color: "#8899c4", size: 10.5, ls: 1.6 })}

<!-- 回复卡 -->
<rect x="640" y="334" width="480" height="152" rx="28" fill="url(#${id}-card)" stroke="rgba(192,132,252,0.45)" stroke-width="1.5"/>
${circle(680, 374, 17, accent)}
${path("M 672 374 L 678 380 L 688 368", "none", 'stroke="#1a0f2e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"')}
${T(708, 381, "已把主驾温度调到 24°C", { size: 19.5, weight: 500, fill: "#f2f6ff" })}
${T(668, 412, "INTENT · CLIMATE.SET_TEMPERATURE · 0.97", { size: 10, fill: "#9fb0dd", mono: true, ls: 0.3 })}
${pill(748, 452, 118, 36, "撤销", { fill: "rgba(255,255,255,0.04)", stroke: "rgba(255,255,255,0.2)", color: "#cdd9f5", size: 12.5, ls: 0.4, weight: 500 })}
${pill(902, 452, 132, 36, "好的，谢谢", { fill: `url(#${id}-btn)`, stroke: "transparent", color: "#140a26", size: 12.5, ls: 0.4, weight: 700 })}

<!-- 多模态 -->
${T(640, 520, "MULTIMODAL · 语音 + 屏幕 + 方向盘", { size: 10.5, fill: "#8398c4", ls: 2, weight: 700 })}
${tiles
  .map((tl, i) => {
    const x = 640 + i * 166;
    return `<rect x="${x}" y="536" width="148" height="144" rx="26" fill="url(#${id}-card)" stroke="#26386a" stroke-width="1.4"/>
    ${tileGlyph(tl.kind, x + 74, 590)}
    ${T(x + 74, 640, tl.label, { size: 11.5, fill: "#dfe7fb", anchor: "middle", weight: 600, ls: 0.6 })}
    ${T(x + 74, 660, tl.sub, { size: 9.5, fill: "#7f93c4", anchor: "middle" })}`;
  })
  .join("")}
${path("M 796 608 H 806 M 802 603 L 807 608 L 802 613", "none", 'stroke="#c084fc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"')}
${path("M 962 608 H 972 M 968 603 L 973 608 L 968 613", "none", 'stroke="#c084fc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"')}
`,
    "语音交互原创插画：发光语音光环、声波、对话状态与多模态反馈",
  );
}

function polarLocal(cx, cy, r, deg) {
  const a = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

/* ------------------------------------------------------------------ */
/* 08 · 辅助驾驶 ASSISTED DRIVING                                      */
/* ------------------------------------------------------------------ */
export function plateAdas() {
  const id = "p8";
  const accent = "#2dd4bf";
  const blue = "#38bdf8";
  const amber = "#fbbf24";

  const px = 76,
    py = 104,
    pw = 812,
    ph = 616;

  const bboxLabel = (cx, cy, text, color = blue) =>
    rr(cx - 52, cy - 15, 104, 30, 15, "rgba(6,12,24,0.9)", `stroke="${color}" stroke-opacity="0.55" stroke-width="1.2"`) +
    T(cx, cy + 4, text, { size: 10, fill: "#d7ecff", anchor: "middle", weight: 600, ls: 0.8 });

  const carTop = (cx, cy, w, h, body = "#13284c", stroke = "#38bdf8") => `
    ${rr(cx - w / 2 - 10, cy - h / 2 - 10, w + 20, h + 20, 16, "none", `stroke="${stroke}" stroke-width="1.6" stroke-dasharray="6 6" opacity="0.85"`)}
    ${rr(cx - w / 2, cy - h / 2, w, h, Math.min(20, w * 0.28), body, `stroke="${stroke}" stroke-width="1.8"`)}
    ${rr(cx - w * 0.32, cy - h * 0.28, w * 0.64, h * 0.16, 6, "#0a1730")}
    ${rr(cx - w * 0.3, cy + h * 0.2, w * 0.6, h * 0.12, 5, "#0a1730")}
  `;

  return svgDoc(
    `
${frame(id, { accent, accent2: blue, num: "08", en: "ASSISTED DRIVING", zh: "辅助驾驶", bgA: "#060d16", bgB: "#0a1724" })}
<defs>
  <linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#081426"/><stop offset="1" stop-color="#0d2138"/>
  </linearGradient>
  <linearGradient id="${id}-road" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#10243f"/><stop offset="1" stop-color="#081322"/>
  </linearGradient>
  <radialGradient id="${id}-fan" cx="0.5" cy="1" r="1">
    <stop offset="0" stop-color="#2dd4bf" stop-opacity="0.34"/>
    <stop offset="0.6" stop-color="#2dd4bf" stop-opacity="0.08"/>
    <stop offset="1" stop-color="#2dd4bf" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="${id}-card" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0e1c2e"/><stop offset="1" stop-color="#0a1524"/>
  </linearGradient>
  <radialGradient id="${id}-ego" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#2dd4bf" stop-opacity="0.45"/>
    <stop offset="1" stop-color="#2dd4bf" stop-opacity="0"/>
  </radialGradient>
  <clipPath id="${id}-clip"><rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="36"/></clipPath>
</defs>

<!-- 主感知视图 -->
<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="36" fill="#081221" stroke="rgba(45,212,191,0.3)" stroke-width="1.8"/>
<g clip-path="url(#${id}-clip)">
  <rect x="${px}" y="300" width="${pw}" height="420" fill="url(#${id}-sky)"/>
  <ellipse cx="482" cy="300" rx="360" ry="70" fill="url(#${id}-fan)" opacity="0.7"/>
  <polygon points="470,300 494,300 900,720 64,720" fill="url(#${id}-road)"/>
  <!-- 车道线 -->
  <path d="M 470 300 L 86 720" stroke="#2f6f8c" stroke-width="4" opacity="0.75"/>
  <path d="M 494 300 L 878 720" stroke="#2f6f8c" stroke-width="4" opacity="0.75"/>
  <path d="M 478 300 L 272 720" stroke="#7dd3fc" stroke-width="3" stroke-dasharray="14 22" opacity="0.5"/>
  <path d="M 486 300 L 670 720" stroke="#7dd3fc" stroke-width="3" stroke-dasharray="14 22" opacity="0.5"/>
  <!-- 感知扇面 -->
  <polygon points="482,600 190,300 774,300" fill="url(#${id}-fan)" opacity="0.8"/>
  ${[120, 190, 260, 330].map((r) => path(arcPath(482, 600, r, -58, 58), "none", `stroke="#2dd4bf" stroke-width="1.4" opacity="${0.34 - r / 1200}" stroke-dasharray="3 9"`)).join("")}
  <!-- 自车走廊 -->
  <polygon points="470,300 494,300 594,720 370,720" fill="#2dd4bf" opacity="0.06"/>
  <!-- 规划路径 -->
  <path d="M 482 540 C 490 470 560 430 640 410 S 760 360 836 330" fill="none" stroke="#38bdf8" stroke-width="10" opacity="0.22" filter="url(#${id}-blur-s)"/>
  <path d="M 482 540 C 490 470 560 430 640 410 S 760 360 836 330" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" opacity="0.9"/>

  <!-- 目标车辆 -->
  ${carTop(350, 486, 66, 104)}
  ${bboxLabel(350, 402, "CAR · 0.98", blue)}
  ${carTop(540, 452, 58, 92)}
  ${bboxLabel(540, 378, "CAR · 0.96", blue)}
  ${carTop(655, 392, 82, 108, "#152a4c", "#7dd3fc")}
  ${bboxLabel(655, 310, "TRUCK · 0.94", "#7dd3fc")}
  <!-- 骑行者 -->
  <g transform="translate(792,560)">
    <rect x="-34" y="-46" width="68" height="92" rx="12" fill="none" stroke="${amber}" stroke-width="1.6" stroke-dasharray="6 6" opacity="0.85"/>
    ${circle(-10, 16, 11, "none", 'stroke="#fde68a" stroke-width="2.2"')}
    ${circle(16, 16, 11, "none", 'stroke="#fde68a" stroke-width="2.2"')}
    ${path("M -10 16 L 0 -6 L 16 16 M 0 -6 L 12 -18 M -2 -22 L 12 -22", "none", 'stroke="#fde68a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"')}
  </g>
  ${bboxLabel(792, 498, "CYCLIST · 0.88", amber)}

  <!-- 自车 -->
  <ellipse cx="482" cy="588" rx="150" ry="120" fill="url(#${id}-ego)"/>
  <rect x="428" y="512" width="108" height="152" rx="34" fill="#eaf7ff" stroke="#2dd4bf" stroke-width="3"/>
  <rect x="440" y="530" width="84" height="34" rx="14" fill="#0c1c34"/>
  <rect x="442" y="590" width="80" height="24" rx="11" fill="#0c1c34"/>
  <rect x="458" y="566" width="48" height="30" rx="10" fill="#bfe9f5" opacity="0.75"/>
  <rect x="434" y="604" width="12" height="26" rx="6" fill="#2dd4bf" opacity="0.8"/>
  <rect x="518" y="604" width="12" height="26" rx="6" fill="#2dd4bf" opacity="0.8"/>
  <!-- 雷达波纹 -->
  ${[26, 40].map((r) => circle(482, 588, 96 + r, "none", `stroke="#2dd4bf" stroke-width="1.4" opacity="${0.28 - r / 300}" stroke-dasharray="4 10"`)).join("")}

  <!-- 顶部状态 -->
  ${circle(106, 142, 5, accent)}
  ${T(120, 146, "ASSISTED DRIVING · ACTIVE", { size: 11, fill: "#9ff0e3", ls: 2, weight: 700 })}
  ${T(120, 168, "EGO · 88 km/h · 3 LANES", { size: 9.5, fill: "#5f86a6", ls: 1.6, weight: 600 })}
  ${pill(806, 140, 128, 32, "NOA · 领航辅助", { fill: "rgba(45,212,191,0.12)", stroke: "rgba(45,212,191,0.42)", color: "#8ff1e4", size: 10.5, ls: 0.8 })}

  <!-- 底部状态条 -->
  <rect x="104" y="644" width="756" height="52" rx="18" fill="rgba(5,10,20,0.82)" stroke="rgba(45,212,191,0.25)" stroke-width="1"/>
  ${pill(206, 670, 178, 32, "HANDS ON WHEEL", { fill: "rgba(251,191,36,0.14)", stroke: "rgba(251,191,36,0.55)", color: "#fde68a", size: 10.5, ls: 1.2 })}
  ${T(318, 675, "系统持续监测中 · 随时准备接管", { size: 12.5, fill: "#b9cde4", weight: 500 })}
  ${T(842, 675, "00:42", { size: 14, fill: "#9ff0e3", anchor: "end", weight: 600, mono: true })}

</g>

<!-- 右侧信息卡 -->
<rect x="908" y="104" width="216" height="176" rx="26" fill="url(#${id}-card)" stroke="#24385a" stroke-width="1.5"/>
${T(932, 140, "NEXT MANEUVER", { size: 10, fill: "#8296bd", ls: 1.8, weight: 700 })}
<path d="M 944 212 V 184 Q 944 172 956 172 H 980" fill="none" stroke="#5eead4" stroke-width="6" stroke-linecap="round"/>
<path d="M 970 158 L 990 172 L 970 186 Z" fill="#5eead4"/>
${T(1002, 178, "600 m", { size: 22, weight: 600, fill: "#f2f6ff" })}
${T(932, 242, "汇入 G2 京沪高速", { size: 14, fill: "#d6e4f7", weight: 500 })}
${T(932, 262, "右侧车道 · 2 公里后驶出", { size: 10.5, fill: "#7f93b5" })}

<rect x="908" y="296" width="216" height="176" rx="26" fill="url(#${id}-card)" stroke="#24385a" stroke-width="1.5"/>
${T(932, 332, "CONFIDENCE · 置信度", { size: 10, fill: "#8296bd", ls: 1.8, weight: 700 })}
${T(932, 384, "98%", { size: 40, weight: 600, fill: "#f2f6ff", ls: -1 })}
${[
  ["PERCEPTION", 0.98],
  ["PLANNING", 0.95],
  ["CONTROL", 0.97],
].map(([label, v], i) => {
  const y = 412 + i * 20;
  return `${T(932, y + 4, label, { size: 7.8, fill: "#7188ad", ls: 1 }) }${rr(1004, y - 4, 84, 5, 2.5, "#1c2f4c")}${rr(1004, y - 4, 84 * v, 5, 2.5, accent)}`;
}).join("")}

<rect x="908" y="488" width="216" height="232" rx="26" fill="url(#${id}-card)" stroke="#24385a" stroke-width="1.5"/>
${T(932, 524, "TAKEOVER READY", { size: 10, fill: "#8296bd", ls: 1.8, weight: 700 })}
${circle(1016, 592, 46, "none", 'stroke="#1f3450" stroke-width="8"')}
${path(arcPath(1016, 592, 46, -130, -130 + 0.72 * 260), "none", 'stroke="#2dd4bf" stroke-width="8" stroke-linecap="round"')}
${T(1016, 594, "72", { size: 32, weight: 700, fill: "#f2f6ff", anchor: "middle" })}
${T(1016, 616, "/ 100", { size: 9, fill: "#7f93b5", anchor: "middle", mono: true })}
${T(1016, 668, "随时可接管", { size: 13, fill: "#cfe0f5", anchor: "middle", weight: 500 })}
${pill(1016, 694, 120, 28, "HANDS ON", { fill: "rgba(251,191,36,0.12)", stroke: "rgba(251,191,36,0.45)", color: "#fde68a", size: 9.5, ls: 1.4 })}
`,
    "辅助驾驶原创插画：道路感知目标框、自车雷达扇面、状态条与置信度面板",
  );
}

/* ------------------------------------------------------------------ */
/* 09 · 导航 NAVIGATION & MAP                                          */
/* ------------------------------------------------------------------ */
export function plateNavigation() {
  const id = "p9";
  const accent = "#4ade80";
  const blue = "#38bdf8";

  return svgDoc(
    `
${frame(id, { accent, accent2: blue, num: "09", en: "NAVIGATION & MAP", zh: "导航", bgA: "#060d17", bgB: "#0a1622" })}
<defs>
  <linearGradient id="${id}-map" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0b1a35"/><stop offset="1" stop-color="#081124"/>
  </linearGradient>
  <linearGradient id="${id}-route" x1="0" y1="1" x2="1" y2="0">
    <stop offset="0" stop-color="#4ade80"/><stop offset="0.55" stop-color="#38bdf8"/><stop offset="1" stop-color="#6c8bff"/>
  </linearGradient>
  <linearGradient id="${id}-pin" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#86efac"/><stop offset="1" stop-color="#16a34a"/>
  </linearGradient>
  <linearGradient id="${id}-card" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0e1c33"/><stop offset="1" stop-color="#0a1528"/>
  </linearGradient>
  <clipPath id="${id}-clip"><rect x="68" y="104" width="1064" height="616" rx="36"/></clipPath>
</defs>

<!-- 地图底板 -->
<rect x="68" y="104" width="1064" height="616" rx="36" fill="url(#${id}-map)" stroke="rgba(74,222,128,0.3)" stroke-width="1.8"/>
<g clip-path="url(#${id}-clip)">
  <!-- 街区 -->
  <polygon points="68,104 300,104 260,240 68,260" fill="#0e1f42"/>
  <polygon points="330,104 600,104 560,210 310,230" fill="#0c1b3a"/>
  <polygon points="640,104 900,104 930,200 650,220" fill="#0e1f42"/>
  <polygon points="960,104 1132,104 1132,260 980,230" fill="#0c1b3a"/>
  <polygon points="68,300 230,280 280,460 68,480" fill="#0c1b3a"/>
  <polygon points="300,270 520,250 540,360 330,400" fill="#0e1f42"/>
  <polygon points="600,250 780,240 800,340 620,360" fill="#0c1b3a"/>
  <polygon points="840,260 1132,290 1132,420 880,400" fill="#0e1f42"/>
  <polygon points="68,520 300,500 340,720 68,720" fill="#0e1f42"/>
  <polygon points="380,550 560,520 620,720 400,720" fill="#0c1b3a"/>
  <polygon points="780,470 1132,460 1132,600 820,560" fill="#0c1b3a"/>
  <polygon points="860,620 1132,640 1132,720 880,720" fill="#0e1f42"/>
  <!-- 公园与水系 -->
  <polygon points="545,540 700,510 760,640 640,700 560,650" fill="#0c2c24" opacity="0.9"/>
  <path d="M 700 720 C 760 640 860 650 920 600 S 1050 560 1132 570 L1132 720 Z" fill="#0e3054" opacity="0.75"/>
  <path d="M 740 660 C 800 620 880 630 930 590 S 1050 550 1132 558" fill="none" stroke="#1d4a77" stroke-width="2" opacity="0.7"/>

  <!-- 路网 -->
  <g fill="none" stroke-linecap="round">
    <path d="M 68 420 C 260 380 420 400 620 330 S 900 260 1132 230" stroke="#2a3f70" stroke-width="18"/>
    <path d="M 68 420 C 260 380 420 400 620 330 S 900 260 1132 230" stroke="#45609c" stroke-width="2" stroke-dasharray="14 16" opacity="0.6"/>
    <path d="M 300 104 C 340 280 320 500 360 720" stroke="#263a66" stroke-width="15"/>
    <path d="M 640 104 C 620 280 660 480 620 720" stroke="#24365f" stroke-width="13"/>
    <path d="M 940 104 C 920 300 960 520 930 720" stroke="#263a66" stroke-width="15"/>
    <path d="M 68 590 C 300 560 520 590 760 520 S 1000 500 1132 480" stroke="#1e2f55" stroke-width="8"/>
    <path d="M 430 104 C 450 260 440 420 470 720" stroke="#1c2c50" stroke-width="6"/>
    <path d="M 800 104 C 780 300 800 420 840 560 S 860 660 850 720" stroke="#1c2c50" stroke-width="6"/>
    <path d="M 68 300 C 300 260 520 270 700 210 S 980 170 1132 160" stroke="#182848" stroke-width="5"/>
    <path d="M 68 690 C 240 660 420 680 600 630 S 900 600 1132 620" stroke="#182848" stroke-width="5"/>
  </g>

  <!-- 路线 -->
  <path d="M 246 628 C 300 590 300 520 380 500 C 450 482 450 430 520 410 S 610 330 700 330 C 770 330 810 342 850 332 S 892 328 908 326" fill="none" stroke="url(#${id}-route)" stroke-width="26" stroke-linecap="round" opacity="0.22" filter="url(#${id}-blur-s)"/>
  <path d="M 246 628 C 300 590 300 520 380 500 C 450 482 450 430 520 410 S 610 330 700 330 C 770 330 810 342 850 332 S 892 328 908 326" fill="none" stroke="url(#${id}-route)" stroke-width="11" stroke-linecap="round"/>
  <path d="M 520 410 C 560 398 592 372 620 345" fill="none" stroke="#fbbf24" stroke-width="11" stroke-linecap="round" opacity="0.9"/>

  <!-- 起点 -->
  ${circle(246, 628, 22, "rgba(74,222,128,0.2)")}
  ${circle(246, 628, 15, "none", 'stroke="rgba(74,222,128,0.6)" stroke-width="2"')}
  ${circle(246, 628, 9, "#f4f8ff", 'stroke="#16a34a" stroke-width="3"')}
  <!-- 充电站 -->
  ${circle(700, 330, 26, "#0a1730", 'stroke="#4ade80" stroke-width="2.4"')}
  ${path("M 703 316 L 692 332 H 699 L 695 344 L 708 327 H 700 Z", "#86efac")}
  <!-- 终点 -->
  <path d="M 908 262 C 894 262 884 273 884 286 C 884 304 908 326 908 326 C 908 326 932 304 932 286 C 932 273 922 262 908 262 Z" fill="url(#${id}-pin)" stroke="rgba(255,255,255,0.7)" stroke-width="2"/>
  ${circle(908, 286, 8, "#f4f8ff")}

  <!-- 转向卡 -->
  <rect x="100" y="136" width="392" height="154" rx="28" fill="rgba(8,15,32,0.94)" stroke="rgba(74,222,128,0.45)" stroke-width="1.5"/>
  <rect x="120" y="156" width="94" height="94" rx="22" fill="rgba(74,222,128,0.14)" stroke="rgba(74,222,128,0.4)" stroke-width="1.2"/>
  <path d="M 150 222 V 196 Q 150 182 164 182 H 186" fill="none" stroke="#a7f3c4" stroke-width="8" stroke-linecap="round"/>
  <path d="M 176 164 L 200 182 L 176 200 Z" fill="#a7f3c4"/>
  ${T(236, 198, "300 m", { size: 40, weight: 700, fill: "#f4f9ff", ls: -0.5 })}
  ${T(236, 230, "右转进入 世纪大道", { size: 17.5, fill: "#cfe4d7", weight: 500 })}
  ${[0, 1, 2].map((i) => rr(236 + i * 30, 250, 22, 24, 7, i === 1 ? "#4ade80" : "rgba(255,255,255,0.08)", `stroke="${i === 1 ? "transparent" : "rgba(255,255,255,0.14)"}"`)).join("")}

  <!-- ETA 卡 -->
  <rect x="846" y="136" width="254" height="116" rx="26" fill="rgba(8,15,32,0.94)" stroke="rgba(255,255,255,0.14)" stroke-width="1.4"/>
  ${T(872, 180, "18", { size: 36, weight: 700, fill: "#f4f9ff" })}
  ${T(922, 180, "min", { size: 15, fill: "#a9b6d4", weight: 500 })}
  ${T(872, 206, "9.2 km · 09:52 到达", { size: 12.5, fill: "#9fb2d6", weight: 500 })}
  ${circle(878, 230, 4, "#4ade80")}
  ${T(890, 234, "最快路线 · 红绿灯 6", { size: 10.5, fill: "#8fa6c8", ls: 0.4 })}

  <!-- 充电提示 -->
  ${pill(772, 366, 122, 30, "充电 · 剩余 32%", { fill: "rgba(8,15,32,0.92)", stroke: "rgba(74,222,128,0.5)", color: "#a7f3c4", size: 10.5, ls: 0.4 })}

  <!-- 底部信息 -->
  ${pill(322, 674, 300, 34, "Route · 2 个备选 · 充电 1 站", { fill: "rgba(8,15,32,0.88)", stroke: "rgba(255,255,255,0.14)", color: "#d6e4f7", size: 11.5, ls: 0.4 })}

  <!-- 缩放控件 -->
  <rect x="1066" y="392" width="38" height="100" rx="19" fill="rgba(8,15,32,0.9)" stroke="rgba(255,255,255,0.16)" stroke-width="1.2"/>
  ${T(1085, 426, "+", { size: 22, fill: "#dfe7fb", anchor: "middle", weight: 500 })}
  ${line(1074, 442, 1096, 442, "#2a3a5a", 1)}
  ${T(1085, 472, "−", { size: 22, fill: "#dfe7fb", anchor: "middle", weight: 500 })}

  <!-- 指南针 -->
  ${circle(1072, 648, 34, "rgba(8,15,32,0.9)", 'stroke="rgba(255,255,255,0.16)" stroke-width="1.2"')}
  ${path("M 1072 624 L 1080 650 L 1072 644 L 1064 650 Z", "#4ade80")}
  ${T(1072, 672, "N", { size: 9.5, fill: "#9fb2d6", anchor: "middle", weight: 700 })}
</g>
`,
    "车载导航原创插画：地图路线、转向卡片、ETA 与补能规划",
  );
}

/* ------------------------------------------------------------------ */
/* 10 · 研究 RESEARCH & CONCEPT                                        */
/* ------------------------------------------------------------------ */
export function plateResearch() {
  const id = "p10";
  const accent = "#fb923c";
  const blue = "#6c8bff";
  const amber = "#fbbf24";

  const note = (x, y, w, h, rot, fill, ink, lines) => {
    const cx = x + w / 2;
    const cy = y + h / 2;
    const body = lines
      .map((ln, i) => T(x + 14, y + 30 + i * 20 + (i === 0 ? 0 : 2), ln, { size: i === 0 ? 13 : 10.5, weight: i === 0 ? 700 : 500, fill: ink, opacity: i === 0 ? 1 : 0.72 }))
      .join("");
    return `<g transform="rotate(${rot} ${cx} ${cy})">
      <rect x="${x + 4}" y="${y + 6}" width="${w}" height="${h}" rx="8" fill="#000000" opacity="0.28"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}"/>
      <rect x="${x + w - 26}" y="${y}" width="26" height="26" rx="6" fill="#000000" opacity="0.1"/>
      <path d="M ${x + w - 22} ${y + 2} L ${x + w - 2} ${y + 22}" stroke="#000000" stroke-opacity="0.18" stroke-width="1.5"/>
      ${body}
    </g>`;
  };

  const scenes = [
    note(114, 250, 128, 90, -3, "#8ea6f8", "#0a1024", ["高速服务区", "排队等桩 · 高峰"]),
    note(256, 256, 124, 92, 2.4, "#9bb0fb", "#0a1024", ["夜间充电", "独自在车里等"]),
    note(128, 366, 128, 88, 2, "#8ea6f8", "#0a1024", ["带娃出行", "孩子坐不住"]),
    note(274, 372, 122, 92, -2.6, "#9bb0fb", "#0a1024", ["冬季续航", "掉电比预期快"]),
    note(188, 474, 128, 84, -1.2, "#8ea6f8", "#0a1024", ["长途自驾", "第一次跑远门"]),
  ].join("");

  const pains = [
    note(466, 252, 130, 92, 2, "#fb8f6a", "#220d05", ["等多久不知道", "进度全靠猜"]),
    note(612, 248, 124, 90, -2.2, "#f9a184", "#220d05", ["充电桩被占", "到了才发现"]),
    note(484, 366, 128, 92, -1.6, "#fb8f6a", "#220d05", ["车机手机不同步", "换端要重来"]),
    note(634, 360, 122, 92, 3, "#f9a184", "#220d05", ["没事可做", "只能刷手机"]),
    note(548, 474, 130, 84, 1.2, "#fb8f6a", "#220d05", ["充电排队", "高峰体验差"]),
  ].join("");

  const opps = [
    note(818, 252, 130, 90, -2.4, "#6ee7b7", "#04241a", ["等待变成休息", "座椅 · 香氛 · 音乐"]),
    note(966, 246, 134, 94, 2, "#86efac", "#04241a", ["进度可视化", "电量与时间预测"]),
    note(840, 364, 128, 90, 2.4, "#6ee7b7", "#04241a", ["车内娱乐联动", "副驾 / 后排屏幕"]),
    note(982, 360, 120, 92, -2, "#86efac", "#04241a", ["手机车机同步", "离车不断线"]),
    note(904, 474, 136, 84, -1, "#6ee7b7", "#04241a", ["充电日历", "预约与提醒"]),
  ].join("");

  const journey = [
    { x: 170, label: "上车" },
    { x: 380, label: "导航" },
    { x: 590, label: "行驶" },
    { x: 800, label: "充电" },
    { x: 1010, label: "下车" },
  ];
  const curve = "M 170 650 C 250 634 300 628 380 642 S 500 660 590 646 S 730 622 800 670 S 920 642 1010 630";

  return svgDoc(
    `
${frame(id, { accent, accent2: blue, num: "10", en: "RESEARCH & CONCEPT", zh: "研究", bgA: "#0d0a0a", bgB: "#16110f" })}
<defs>
  <linearGradient id="${id}-board" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#1a1512"/><stop offset="1" stop-color="#100d0c"/>
  </linearGradient>
  <linearGradient id="${id}-curve" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#fb923c"/><stop offset="1" stop-color="#f472b6"/>
  </linearGradient>
  <radialGradient id="${id}-warm" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#fb923c" stop-opacity="0.14"/>
    <stop offset="1" stop-color="#fb923c" stop-opacity="0"/>
  </radialGradient>
</defs>

<!-- 研究墙 -->
<rect x="68" y="104" width="1064" height="616" rx="36" fill="url(#${id}-board)" stroke="rgba(251,146,60,0.32)" stroke-width="1.8"/>
<ellipse cx="320" cy="300" rx="360" ry="280" fill="url(#${id}-warm)"/>
<ellipse cx="900" cy="420" rx="320" ry="260" fill="url(#${id}-warm)" opacity="0.6"/>
<!-- 画布网格 -->
<g opacity="0.5">
  ${Array.from({ length: 15 }, (_, i) => line(100 + i * 68, 128, 100 + i * 68, 696, "#ffffff", 1, 'opacity="0.035"')).join("")}
  ${Array.from({ length: 9 }, (_, i) => line(100, 140 + i * 68, 1100, 140 + i * 68, "#ffffff", 1, 'opacity="0.035"')).join("")}
</g>

<!-- HMW 卡片 -->
<g transform="rotate(-1.4 320 156)">
  <rect x="114" y="128" width="424" height="62" rx="14" fill="#000000" opacity="0.3"/>
  <rect x="110" y="122" width="424" height="62" rx="14" fill="${amber}"/>
  ${circle(322, 130, 7, "#1a1204")}
  ${circle(322, 130, 3, "#fde68a")}
  ${T(132, 160, "HMW · 如何让长途充电的等待不焦虑？", { size: 18.5, weight: 700, fill: "#1c1404" })}
</g>

<!-- 分栏标题 -->
${T(114, 230, "01 场景 · SCENES", { size: 10.5, fill: "#9db3f2", ls: 2, weight: 700 })}
${line(114, 238, 250, 238, "#8ea6f8", 2, 'opacity="0.5"')}
${T(466, 230, "02 痛点 · PAINS", { size: 10.5, fill: "#fca58a", ls: 2, weight: 700 })}
${line(466, 238, 580, 238, "#fb8f6a", 2, 'opacity="0.5"')}
${T(818, 230, "03 机会 · OPPORTUNITIES", { size: 10.5, fill: "#7ce8bf", ls: 2, weight: 700 })}
${line(818, 238, 996, 238, "#6ee7b7", 2, 'opacity="0.5"')}

<!-- 聚类箭头 -->
<g fill="none" stroke="#a89886" stroke-width="1.6" stroke-dasharray="3 7" opacity="0.6" stroke-linecap="round">
  <path d="M 420 330 C 438 330 444 330 462 330"/>
  <path d="M 774 330 C 790 330 796 330 812 330"/>
</g>
${path("M 456 324 L 464 330 L 456 336", "none", 'stroke="#a89886" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"')}
${path("M 806 324 L 814 330 L 806 336", "none", 'stroke="#a89886" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"')}

${scenes}
${pains}
${opps}

<!-- 旅程地图 -->
${T(114, 600, "JOURNEY MAP · 情绪曲线", { size: 10.5, fill: "#b3a08c", ls: 2, weight: 700 })}
<line x1="140" y1="650" x2="1050" y2="650" stroke="#4a3c32" stroke-width="1.4" stroke-dasharray="3 7"/>
<path d="${curve}" fill="none" stroke="url(#${id}-curve)" stroke-width="16" stroke-linecap="round" opacity="0.2" filter="url(#${id}-blur-s)"/>
<path d="${curve}" fill="none" stroke="url(#${id}-curve)" stroke-width="4.5" stroke-linecap="round"/>
${journey
  .map((s, i) => {
    const dy = [650, 642, 646, 670, 630][i];
    return `<circle cx="${s.x}" cy="650" r="13" fill="#1a1512" stroke="#fb923c" stroke-width="2.4"/><circle cx="${s.x}" cy="${dy}" r="6" fill="#fff7ed" stroke="#fb923c" stroke-width="3"/>${T(s.x, 690, s.label, { size: 12.5, fill: "#d6c7b8", anchor: "middle", weight: 500 })}`;
  })
  .join("")}
${pill(704, 604, 176, 26, "充电环节 · 情绪最低点", { fill: "rgba(26,21,18,0.9)", stroke: "rgba(251,146,60,0.5)", color: "#fdba74", size: 9.5, ls: 0.6 })}
${path("M 792 617 L 800 634", "none", 'stroke="#fb923c" stroke-width="1.6" stroke-linecap="round"')}
`,
    "设计研究原创插画：HMW 问题、便签聚类与用户旅程情绪曲线",
  );
}
