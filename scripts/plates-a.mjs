// 图版 01–05：仪表 / 中控 / HUD / 多屏 / 动效
import {
  W,
  H,
  T,
  rr,
  line,
  path,
  circle,
  polar,
  arcPath,
  pill,
  frame,
  svgDoc,
} from "./art-lib.mjs";

/* ------------------------------------------------------------------ */
/* 01 · 仪表 INSTRUMENT CLUSTER                                        */
/* ------------------------------------------------------------------ */
export function plateCluster() {
  const id = "p1";
  const accent = "#6c8bff";
  const cyan = "#38bdf8";
  const gx = 90,
    gy = 100,
    gw = 1020,
    gh = 580,
    gr = 48;
  const cxL = 306,
    cxR = 894,
    cy = 410,
    R = 150;

  // 左表刻度（0–140 km/h）
  let ticksL = "";
  let numsL = "";
  for (let i = 0; i <= 56; i++) {
    const ang = -130 + i * (260 / 56);
    const major = i % 8 === 0;
    const mid = i % 4 === 0;
    const [x1, y1] = polar(cxL, cy, R - 24, ang);
    const [x2, y2] = polar(cxL, cy, R - (major ? 40 : mid ? 34 : 29), ang);
    ticksL += line(x1, y1, x2, y2, major ? "#b7c6f2" : "#43558c", major ? 2.6 : 1.5, `stroke-linecap="round" opacity="${major ? 0.95 : 0.6}"`);
    if (major && i % 16 === 0) {
      const v = Math.round((i / 56) * 140);
      const [lx, ly] = polar(cxL, cy, R - 62, ang);
      numsL += T(lx, ly + 4.5, String(v), { size: 12.5, fill: "#8094c4", anchor: "middle", weight: 600 });
    }
  }
  // 右表刻度（0–100%）
  let ticksR = "";
  let numsR = "";
  for (let i = 0; i <= 40; i++) {
    const ang = -130 + i * (260 / 40);
    const major = i % 5 === 0;
    const [x1, y1] = polar(cxR, cy, R - 24, ang);
    const [x2, y2] = polar(cxR, cy, R - (major ? 40 : 31), ang);
    ticksR += line(x1, y1, x2, y2, major ? "#b7c6f2" : "#43558c", major ? 2.6 : 1.5, `stroke-linecap="round" opacity="${major ? 0.95 : 0.6}"`);
    if (major && i % 10 === 0 && i !== 20) {
      const [lx, ly] = polar(cxR, cy, R - 62, ang);
      numsR += T(lx, ly + 4.5, String(i * 2.5), { size: 12, fill: "#8094c4", anchor: "middle", weight: 600 });
    }
  }

  const sEnd = -130 + (88 / 140) * 260;
  const rEnd = -130 + 0.76 * 260;

  return svgDoc(
    `
${frame(id, { accent, accent2: cyan, num: "01", en: "INSTRUMENT CLUSTER", zh: "仪表", bgA: "#060a15", bgB: "#0a1226" })}
<defs>
  <linearGradient id="${id}-glass" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0e1832"/>
    <stop offset="0.55" stop-color="#0a1125"/>
    <stop offset="1" stop-color="#060b18"/>
  </linearGradient>
  <linearGradient id="${id}-gauge" x1="0" y1="1" x2="1" y2="0">
    <stop offset="0" stop-color="#2338c9"/>
    <stop offset="0.55" stop-color="#6c8bff"/>
    <stop offset="1" stop-color="#7dd3fc"/>
  </linearGradient>
  <linearGradient id="${id}-gauge2" x1="0" y1="1" x2="1" y2="0">
    <stop offset="0" stop-color="#1f9d73"/>
    <stop offset="0.6" stop-color="#2dd4bf"/>
    <stop offset="1" stop-color="#7dd3fc"/>
  </linearGradient>
  <linearGradient id="${id}-border" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#9db6ff" stop-opacity="0.6"/>
    <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.1"/>
    <stop offset="1" stop-color="#6c8bff" stop-opacity="0.35"/>
  </linearGradient>
  <linearGradient id="${id}-dash" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#080d1b"/>
    <stop offset="1" stop-color="#02040a"/>
  </linearGradient>
  <radialGradient id="${id}-carglow" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#6c8bff" stop-opacity="0.42"/>
    <stop offset="1" stop-color="#6c8bff" stop-opacity="0"/>
  </radialGradient>
  <clipPath id="${id}-clip"><rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="${gr}"/></clipPath>
</defs>

<!-- 座舱仪表台氛围 -->
<path d="M0 648 C 200 602 420 632 600 648 C 800 666 1010 614 1200 660 L1200 800 L0 800 Z" fill="url(#${id}-dash)"/>
<path d="M0 648 C 200 602 420 632 600 648 C 800 666 1010 614 1200 660" fill="none" stroke="#1d2a4d" stroke-width="2"/>
<ellipse cx="600" cy="420" rx="470" ry="250" fill="url(#${id}-carglow)" opacity="0.55"/>

<!-- 仪表玻璃面板 -->
<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="${gr}" fill="url(#${id}-glass)" stroke="url(#${id}-border)" stroke-width="2"/>
<g clip-path="url(#${id}-clip)">
  <!-- 顶部状态栏 -->
  ${T(150, 158, "09:41", { size: 19, weight: 600, fill: "#e3eaff" })}
  ${T(150, 180, "周四 · 12°C", { size: 11.5, fill: "#7d90be", weight: 500 })}
  ${pill(600, 150, 118, 32, "NORMAL", { fill: "rgba(108,139,255,0.12)", stroke: "rgba(108,139,255,0.5)", color: "#b9c9ff", size: 12, ls: 2.2 })}
  ${T(1050, 158, "22°C", { size: 19, weight: 600, fill: "#e3eaff", anchor: "end" })}
  ${T(1050, 180, "RANGE 620 km", { size: 11.5, fill: "#7d90be", anchor: "end" })}

  <!-- 左：车速 -->
  <circle cx="${cxL}" cy="${cy}" r="176" fill="url(#${id}-carglow)" opacity="0.5"/>
  ${path(arcPath(cxL, cy, R, -130, 130), "none", 'stroke="#17233f" stroke-width="12" stroke-linecap="round"')}
  ${ticksL}
  ${numsL}
  ${path(arcPath(cxL, cy, R, -130, sEnd), "none", 'stroke="url(#${id}-gauge)" stroke-width="12" stroke-linecap="round"')}
  ${path(arcPath(cxL, cy, R, -130, sEnd), "none", 'stroke="url(#${id}-gauge)" stroke-width="22" stroke-linecap="round" opacity="0.22" filter="url(#${id}-blur-s)"')}
  ${circle(...polar(cxL, cy, R, sEnd), 9, "#eaf2ff", 'stroke="#6c8bff" stroke-width="4"')}
  ${T(cxL, 462, "88", { size: 128, fill: "#f6f9ff", anchor: "middle", weight: 700, ls: -2 })}
  ${T(cxL, 502, "km/h", { size: 18, fill: "#93a6d6", anchor: "middle", weight: 500, ls: 1.5 })}
  ${pill(cxL, 544, 74, 28, "D · 自动", { fill: "rgba(56,189,248,0.12)", stroke: "rgba(56,189,248,0.4)", color: "#8fdcff", size: 11 })}

  <!-- 中：辅助驾驶视图 -->
  ${pill(600, 288, 92, 28, "READY", { fill: "rgba(45,212,191,0.12)", stroke: "rgba(45,212,191,0.5)", color: "#7ff0dd", size: 11, ls: 2.4 })}
  <circle cx="600" cy="438" r="130" fill="url(#${id}-carglow)" opacity="0.85"/>
  ${path(arcPath(600, 438, 84, -46, 46), "none", 'stroke="#38bdf8" stroke-width="1.8" opacity="0.55" stroke-linecap="round"')}
  ${path(arcPath(600, 438, 112, -42, 42), "none", 'stroke="#38bdf8" stroke-width="1.6" opacity="0.32" stroke-linecap="round"')}
  ${path(arcPath(600, 438, 140, -38, 38), "none", 'stroke="#38bdf8" stroke-width="1.4" opacity="0.18" stroke-linecap="round"')}
  ${path("M 500 560 L 558 344", "none", 'stroke="#4f6fc2" stroke-width="4" stroke-linecap="round" opacity="0.85"')}
  ${path("M 700 560 L 642 344", "none", 'stroke="#4f6fc2" stroke-width="4" stroke-linecap="round" opacity="0.85"')}
  ${line(600, 560, 600, 344, "#9db4ee", 2, 'stroke-dasharray="3 12" opacity="0.5" stroke-linecap="round"')}
  <!-- 前车 -->
  <rect x="576" y="350" width="48" height="70" rx="16" fill="#0e1b3a" stroke="#38bdf8" stroke-width="1.8"/>
  <rect x="584" y="360" width="32" height="16" rx="7" fill="#14305a"/>
  <rect x="586" y="396" width="28" height="10" rx="5" fill="#14305a"/>
  <!-- 自车 -->
  <rect x="561" y="428" width="78" height="118" rx="28" fill="#e9f0ff" stroke="#6c8bff" stroke-width="2.5"/>
  <rect x="571" y="444" width="58" height="24" rx="11" fill="#0c1630"/>
  <rect x="573" y="500" width="54" height="18" rx="9" fill="#0c1630"/>
  <rect x="584" y="468" width="32" height="26" rx="8" fill="#c7d6ff" opacity="0.7"/>
  <rect x="566" y="510" width="10" height="18" rx="5" fill="#6c8bff" opacity="0.75"/>
  <rect x="624" y="510" width="10" height="18" rx="5" fill="#6c8bff" opacity="0.75"/>

  <!-- 底部状态图标 -->
  <g transform="translate(0,0)">
    ${[0, 1, 2, 3].map((i) => {
      const x = 528 + i * 48;
      const warn = i === 1;
      const col = warn ? "#fbbf24" : "#7f93c4";
      const stroke = warn ? "rgba(251,191,36,0.5)" : "rgba(127,147,196,0.35)";
      const fill = warn ? "rgba(251,191,36,0.12)" : "rgba(255,255,255,0.03)";
      let g = "";
      if (i === 0) g = path("M-6 -6 L0 -9 L6 -6 M-4 -2 H4 M-4 3 H4", "none", `stroke="${col}" stroke-width="1.8" stroke-linecap="round"`);
      if (i === 1) g = circle(0, 0, 6, "none", `stroke="${col}" stroke-width="1.8"`) + path("M0 -3 V1 M0 4 V4.4", "none", `stroke="${col}" stroke-width="2" stroke-linecap="round"`);
      if (i === 2) g = path("M-8 4 L-3 -5 L3 4 Z M3 -4 L8 4", "none", `stroke="${col}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`);
      if (i === 3) g = path("M-3 -7 L5 -3 V1 C5 5 2 7 -3 8 Z", "none", `stroke="${col}" stroke-width="1.8" stroke-linejoin="round"`);
      return rr(x - 18, 616 - 16, 36, 32, 10, fill, `stroke="${stroke}" stroke-width="1"`) + `<g transform="translate(${x},616)">${g}</g>`;
    }).join("")}
  </g>
  ${T(600, 664, "TRIP 128.4 km  ·  用时 2h 14m", { size: 11.5, fill: "#7185b4", anchor: "middle", ls: 0.6 })}

  <!-- 右：电量与续航 -->
  <circle cx="${cxR}" cy="${cy}" r="176" fill="url(#${id}-carglow)" opacity="0.35"/>
  ${path(arcPath(cxR, cy, R, -130, 130), "none", 'stroke="#17233f" stroke-width="12" stroke-linecap="round"')}
  ${ticksR}
  ${numsR}
  ${path(arcPath(cxR, cy, R, -130, rEnd), "none", 'stroke="url(#${id}-gauge2)" stroke-width="12" stroke-linecap="round"')}
  ${path(arcPath(cxR, cy, R, -130, rEnd), "none", 'stroke="url(#${id}-gauge2)" stroke-width="22" stroke-linecap="round" opacity="0.22" filter="url(#${id}-blur-s)"')}
  ${circle(...polar(cxR, cy, R, rEnd), 9, "#eafff9", 'stroke="#2dd4bf" stroke-width="4"')}
  <!-- 电池图标 -->
  <rect x="862" y="318" width="62" height="30" rx="9" fill="none" stroke="#8fe8d8" stroke-width="2.2"/>
  <rect x="926" y="327" width="7" height="12" rx="3.5" fill="#8fe8d8"/>
  <rect x="868" y="324" width="34" height="18" rx="5" fill="#2dd4bf" opacity="0.85"/>
  <path d="M 892 322 L 883 335 H 889 L 885 344 L 896 330 H 890 Z" fill="#eafff9"/>
  ${T(cxR, 462, "76%", { size: 112, fill: "#f6f9ff", anchor: "middle", weight: 700, ls: -2 })}
  ${T(cxR, 502, "620 km 续航", { size: 18, fill: "#8fe8d8", anchor: "middle", weight: 500, ls: 1 })}
  ${pill(cxR, 544, 86, 28, "AVG 13.8", { fill: "rgba(45,212,191,0.1)", stroke: "rgba(45,212,191,0.35)", color: "#8fe8d8", size: 11 })}

  <!-- 玻璃反光 -->
  <path d="M ${gx} ${gy} H 560 L 300 ${gy + gh} H ${gx} Z" fill="#ffffff" opacity="0.028"/>
  <path d="M ${gx + gw} ${gy} H 1050 L 1080 ${gy + gh} H ${gx + gw} Z" fill="#ffffff" opacity="0.02"/>
</g>
${roundTickMarks(gx, gy, gw, gh)}
<!-- 方向盘上缘 -->
<path d="M 150 800 C 240 724 440 684 600 684 C 760 684 960 724 1050 800" fill="none" stroke="#24325b" stroke-width="16" stroke-linecap="round" opacity="0.55"/>
<path d="M 150 800 C 240 724 440 684 600 684 C 760 684 960 724 1050 800" fill="none" stroke="#4a62a8" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
`,
    "仪表 HMI 原创插画：双环车速表、电量表与中央辅助驾驶视图",
  );
}

function roundTickMarks(x, y, w, h) {
  // 玻璃边缘的细微刻度装饰
  let s = "";
  for (let i = 0; i < 9; i++) {
    const px = x + w * 0.12 + (i * w * 0.76) / 8;
    s += line(px, y + h - 8, px, y + h - (i % 4 === 0 ? 18 : 13), "#8ea4d6", 1.2, 'opacity="0.35" stroke-linecap="round"');
  }
  return `<g>${s}</g>`;
}

/* ------------------------------------------------------------------ */
/* 02 · 中控 CENTER DISPLAY                                            */
/* ------------------------------------------------------------------ */
export function plateCenterDisplay() {
  const id = "p2";
  const accent = "#5b8cff";
  const cyan = "#38bdf8";
  const sx = 96,
    sy = 92,
    sw = 1008,
    sh = 616,
    sr = 44;

  const railIcons = [
    { glyph: `M-9 1 L0 -8 L9 1 M-6 -1 V8 H6 V-1`, active: true },
    { glyph: `M0 -9 C-5 -9 -8 -5.5 -8 -1.5 C-8 3.5 0 9 0 9 C0 9 8 3.5 8 -1.5 C8 -5.5 5 -9 0 -9 Z M0 -4 A2.5 2.5 0 1 0 0 1 A2.5 2.5 0 1 0 0 -4` },
    { glyph: `M-3 6 V-7 L6 -9 V4 M-6 6 A2.6 2.6 0 1 0 -1 6 A2.6 2.6 0 1 0 -6 6 M3 4 A2.6 2.6 0 1 0 8 4 A2.6 2.6 0 1 0 3 4` },
    { glyph: `M0 -8 V8 M-7 -4 L7 4 M-7 4 L7 -4 M0 -8 L-2 -6 M0 -8 L2 -6 M0 8 L-2 6 M0 8 L2 6` },
    { glyph: `M-5 -8 H5 A3 3 0 0 1 8 -5 V5 A3 3 0 0 1 5 8 H-5 A3 3 0 0 1 -8 5 V-5 A3 3 0 0 1 -5 -8 Z M-1 -3 H1 M0 -4 V-2 M0 5 H0.1` },
    { glyph: `M0 -9 A9 9 0 1 0 0 9 A9 9 0 1 0 0 -9 M0 -4 A4 4 0 1 0 0 4 A4 4 0 1 0 0 -4 M0 -9 V-6 M0 6 V9 M-9 0 H-6 M6 0 H9` },
  ];

  const waveHeights = [8, 14, 20, 11, 24, 16, 9, 18, 26, 13, 8, 17, 22, 10, 15, 25, 12, 19, 9, 14, 21, 11, 16, 8];

  const tiles = [
    { label: "CHARGE · 电量", big: "76%", sub: "620 km 续航", glyph: "bolt" },
    { label: "TYRE · 胎压", big: "2.4", unit: " bar", sub: "四轮胎压正常", glyph: "tyre" },
    { label: "LIGHTS · 灯光", big: "AUTO", sub: "自动大灯已开启", glyph: "light" },
    { label: "TRIP · 行程", big: "128", unit: " km", sub: "用时 2h 14m", glyph: "route" },
  ];

  const tileGlyph = (kind, x, y) => {
    const c = "rgba(160,190,255,0.85)";
    if (kind === "bolt") return `<g transform="translate(${x},${y})">${circle(0, 0, 22, "rgba(56,189,248,0.1)", 'stroke="rgba(56,189,248,0.4)"')}${path("M2 -12 L-7 1 H-1 L-3 12 L7 -2 H1 Z", "#7dd3fc")}</g>`;
    if (kind === "tyre") return `<g transform="translate(${x},${y})">${circle(0, 0, 22, "rgba(108,139,255,0.1)", 'stroke="rgba(108,139,255,0.4)"')}${circle(0, 0, 11, "none", `stroke="${c}" stroke-width="2.4"`)}${circle(0, 0, 3.2, c)}${path("M0 -11 V-6 M11 0 H6 M0 11 V6 M-11 0 H-6", "none", `stroke="${c}" stroke-width="2" stroke-linecap="round"`)}</g>`;
    if (kind === "light") return `<g transform="translate(${x},${y})">${circle(0, 0, 22, "rgba(251,191,36,0.08)", 'stroke="rgba(251,191,36,0.35)"')}${path("M-12 0 C-12 -8 -5 -13 2 -13 C7 -13 10 -10 12 -5 L7 -3 C5 -6 3 -7 0 -7 C-4 -7 -6 -4 -6 0 C-6 4 -4 7 0 7 C3 7 5 6 7 3 L12 5 C10 10 7 13 2 13 C-5 13 -12 8 -12 0 Z", "none", `stroke="${c}" stroke-width="2"`)}</g>`;
    return `<g transform="translate(${x},${y})">${circle(0, 0, 22, "rgba(52,211,153,0.1)", 'stroke="rgba(52,211,153,0.38)"')}${circle(-8, 6, 3.4, "#6ee7b7")}${circle(8, -7, 3.4, "#6ee7b7")}${path("M-8 6 C-4 -2 0 -2 2 -5 S 6 -8 8 -7", "none", 'stroke="#6ee7b7" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="1 5"')}</g>`;
  };

  return svgDoc(
    `
${frame(id, { accent, accent2: cyan, num: "02", en: "CENTER DISPLAY", zh: "中控", bgA: "#060a17", bgB: "#0b142e" })}
<defs>
  <linearGradient id="${id}-screen" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0a1228"/>
    <stop offset="1" stop-color="#060c1a"/>
  </linearGradient>
  <linearGradient id="${id}-border" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#9db6ff" stop-opacity="0.55"/>
    <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.08"/>
    <stop offset="1" stop-color="#5b8cff" stop-opacity="0.3"/>
  </linearGradient>
  <linearGradient id="${id}-route" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#2338c9"/>
    <stop offset="1" stop-color="#7dd3fc"/>
  </linearGradient>
  <linearGradient id="${id}-album" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#6c8bff"/>
    <stop offset="0.55" stop-color="#8b5cf6"/>
    <stop offset="1" stop-color="#ec4899"/>
  </linearGradient>
  <linearGradient id="${id}-card" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#101b39"/>
    <stop offset="1" stop-color="#0b142b"/>
  </linearGradient>
  <linearGradient id="${id}-active" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#6c8bff"/>
    <stop offset="1" stop-color="#2338c9"/>
  </linearGradient>
  <clipPath id="${id}-clip"><rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${sr}"/></clipPath>
  <clipPath id="${id}-map"><rect x="224" y="168" width="540" height="326" rx="28"/></clipPath>
  <radialGradient id="${id}-screen-glow" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#5b8cff" stop-opacity="0.34"/>
    <stop offset="1" stop-color="#5b8cff" stop-opacity="0"/>
  </radialGradient>
</defs>

<ellipse cx="600" cy="420" rx="520" ry="330" fill="url(#${id}-screen-glow)"/>

<!-- 中控屏 -->
<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${sr}" fill="url(#${id}-screen)" stroke="url(#${id}-border)" stroke-width="2.4"/>
<rect x="${sx - 10}" y="${sy - 10}" width="${sw + 20}" height="${sh + 20}" rx="${sr + 10}" fill="none" stroke="#1a2748" stroke-width="1.5" opacity="0.6"/>
<g clip-path="url(#${id}-clip)">
  <!-- 顶部状态栏 -->
  ${T(130, 140, "09:41", { size: 18, weight: 600, fill: "#eef3ff" })}
  ${pill(600, 134, 132, 30, "P · DRIVE", { fill: "rgba(108,139,255,0.12)", stroke: "rgba(108,139,255,0.4)", color: "#b9c9ff", size: 11, ls: 1.8 })}
  ${T(1068, 140, "22°C", { size: 17, weight: 600, fill: "#eef3ff", anchor: "end" })}
  <g transform="translate(950,140)" stroke="#8fa3d2" stroke-width="2" stroke-linecap="round">
    <path d="M-18 -5 V2 M-13 -8 V5 M-8 -3 V0" fill="none"/>
    <path d="M-1 -7 A9 9 0 0 1 -1 7 M3 -10 A13 13 0 0 1 3 10" fill="none"/>
  </g>

  <!-- 左侧应用栏 -->
  <rect x="124" y="168" width="76" height="454" rx="28" fill="rgba(255,255,255,0.035)" stroke="#22305c" stroke-width="1"/>
  ${railIcons
    .map((ic, i) => {
      const cyc = 214 + i * 66;
      const bg = ic.active ? `fill="url(#${id}-active)" stroke="rgba(255,255,255,0.28)"` : `fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)"`;
      const col = ic.active ? "#ffffff" : "#8094c4";
      return `<rect x="136" y="${cyc - 24}" width="52" height="52" rx="18" ${bg} stroke-width="1"/><g transform="translate(162,${cyc})" fill="none" stroke="${col}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${ic.glyph}"/></g>`;
    })
    .join("")}

  <!-- 地图卡片 -->
  <g clip-path="url(#${id}-map)">
    <rect x="224" y="168" width="540" height="326" fill="#0b1936"/>
    <polygon points="224,190 380,170 420,252 280,290" fill="#13254d"/>
    <polygon points="470,168 640,168 660,236 500,250" fill="#0f1f42"/>
    <polygon points="690,168 764,168 764,250 700,236" fill="#13254d"/>
    <polygon points="224,330 360,310 380,420 224,440" fill="#0f1f42"/>
    <polygon points="430,300 600,280 620,380 460,420" fill="#13254d"/>
    <polygon points="430,450 600,430 620,494 430,494" fill="#0f1f42"/>
    <path d="M 620 494 C 660 440 720 460 764 400 L 764 494 Z" fill="#12395c" opacity="0.85"/>
    <circle cx="350" cy="404" r="34" fill="#103026" opacity="0.9"/>
    <!-- 路网 -->
    <path d="M 224 280 C 340 250 420 300 540 268 S 700 250 764 236" fill="none" stroke="#263a68" stroke-width="11" stroke-linecap="round"/>
    <path d="M 360 168 C 380 280 340 380 380 494" fill="none" stroke="#21335e" stroke-width="10" stroke-linecap="round"/>
    <path d="M 520 168 C 500 280 560 380 520 494" fill="none" stroke="#21335e" stroke-width="9" stroke-linecap="round"/>
    <path d="M 224 430 C 360 420 560 440 764 390" fill="none" stroke="#1d2d54" stroke-width="8" stroke-linecap="round"/>
    <path d="M 224 200 L 764 460" fill="none" stroke="#1a2a50" stroke-width="4"/>
    <path d="M 300 168 L 640 494" fill="none" stroke="#1a2a50" stroke-width="4"/>
    <path d="M 224 260 L 764 310" fill="none" stroke="#2a406f" stroke-width="3"/>
    <!-- 路线 -->
    <path d="M 276 452 C 330 420 360 350 440 340 C 520 330 548 290 620 282 C 668 276 696 244 716 220" fill="none" stroke="url(#${id}-route)" stroke-width="20" stroke-linecap="round" opacity="0.22" filter="url(#${id}-blur-s)"/>
    <path d="M 276 452 C 330 420 360 350 440 340 C 520 330 548 290 620 282 C 668 276 696 244 716 220" fill="none" stroke="url(#${id}-route)" stroke-width="9" stroke-linecap="round"/>
    <circle cx="276" cy="452" r="15" fill="none" stroke="rgba(125,211,252,0.5)" stroke-width="2"/>
    <circle cx="276" cy="452" r="9" fill="#f4f8ff"/>
    <path d="M 716 204 C 705 204 698 213 698 223 C 698 236 716 250 716 250 C 716 250 734 236 734 223 C 734 213 727 204 716 204 Z" fill="url(#${id}-route)" stroke="rgba(255,255,255,0.6)" stroke-width="1.5"/>
    <circle cx="716" cy="223" r="5.5" fill="#f4f8ff"/>
    <!-- 地图浮层 -->
    ${pill(304, 200, 136, 32, "Home → Studio", { fill: "rgba(8,14,30,0.82)", stroke: "rgba(255,255,255,0.14)", color: "#dbe6ff", size: 11.5, ls: 0.4 })}
    ${pill(668, 300, 122, 32, "18 min · 9.2 km", { fill: "rgba(8,14,30,0.86)", stroke: "rgba(125,211,252,0.4)", color: "#a9e6ff", size: 11.5, ls: 0.2 })}
    <g transform="translate(722,452)">
      ${circle(0, 0, 21, "rgba(8,14,30,0.85)", 'stroke="rgba(255,255,255,0.14)"')}
      ${path("M0 -11 L4 5 L0 2 L-4 5 Z", "#8fb4ff")}
      ${T(0, 16, "N", { size: 8.5, fill: "#c6d5f5", anchor: "middle", weight: 700 })}
    </g>
  </g>
  <rect x="224" y="168" width="540" height="326" rx="28" fill="none" stroke="#2a3c6c" stroke-width="1.5"/>

  <!-- 媒体卡片 -->
  <rect x="784" y="168" width="292" height="196" rx="28" fill="url(#${id}-card)" stroke="#26386a" stroke-width="1.5"/>
  <rect x="804" y="186" width="78" height="78" rx="16" fill="url(#${id}-album)"/>
  <g transform="translate(843,225) scale(0.9)" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-4 14 V-12 L14 -16 V10"/>
    <circle cx="-9" cy="14" r="5" fill="#ffffff" stroke="none"/>
    <circle cx="9" cy="10" r="5" fill="#ffffff" stroke="none"/>
  </g>
  ${T(898, 210, "Night Drive", { size: 18.5, weight: 600, fill: "#f2f6ff" })}
  ${T(898, 230, "LINJUN RADIO · 车载歌单", { size: 10.5, fill: "#8496c2" })}
  <g transform="translate(920,266)">
    ${circle(0, 0, 16, "#eef3ff")}
    ${path("M-3 -7 L7 0 L-3 7 Z", "#0b1226")}
    ${path("M-28 -5 V5 M-32 -2 V2 M28 -5 V5 M32 -2 V2", "none", 'stroke="#7f93c4" stroke-width="2.4" stroke-linecap="round"')}
  </g>
  ${/* 波形条 */ ""}
  <g>
    ${waveHeights
      .map((h, i) => {
        const x = 804 + i * 10.6;
        const on = i < 15;
        return rr(x, 348 - h, 5, h, 2.5, on ? (i % 3 === 0 ? "#7dd3fc" : "#6c8bff") : "#293a66", `opacity="${on ? 0.95 : 0.7}"`);
      })
      .join("")}
  </g>
  ${T(1056, 198, "02:41", { size: 11, fill: "#8094c4", anchor: "end" })}

  <!-- 空调卡片 -->
  <rect x="784" y="378" width="292" height="120" rx="28" fill="url(#${id}-card)" stroke="#26386a" stroke-width="1.5"/>
  ${T(808, 406, "CLIMATE · 主驾", { size: 10.5, fill: "#8496c2", ls: 1.6, weight: 600 })}
  ${T(808, 458, "22.0°", { size: 44, weight: 600, fill: "#f2f6ff", ls: -1 })}
  ${circle(1016, 432, 17, "rgba(255,255,255,0.04)", 'stroke="rgba(255,255,255,0.18)"')}
  ${T(1016, 438, "−", { size: 22, fill: "#cdd9f5", anchor: "middle", weight: 500 })}
  ${circle(1058, 432, 17, "rgba(108,139,255,0.18)", 'stroke="rgba(108,139,255,0.55)"')}
  ${T(1058, 438, "+", { size: 20, fill: "#b9c9ff", anchor: "middle", weight: 500 })}
  ${[8, 13, 18, 11, 7].map((h, i) => rr(1000 + i * 12, 478 - h, 6, h, 3, i < 3 ? "#6c8bff" : "#2c3d6b")).join("")}
  ${T(1000, 486, "AUTO", { size: 9, fill: "#7f93c4", ls: 1.4, weight: 700 })}

  <!-- 底部四张快捷卡片 -->
  ${tiles
    .map((tl, i) => {
      const x = 224 + i * 216;
      return `
      <rect x="${x}" y="508" width="204" height="128" rx="24" fill="url(#${id}-card)" stroke="#26386a" stroke-width="1.5"/>
      ${T(x + 22, 540, tl.label, { size: 10.5, fill: "#8496c2", ls: 1.6, weight: 600 })}
      ${T(x + 22, 590, tl.big, { size: 32, weight: 600, fill: "#f2f6ff", ls: -0.5 })}
      ${tl.unit ? T(x + 22 + tl.big.length * 19 + 4, 590, tl.unit.trim(), { size: 14, fill: "#9fb2de", weight: 500 }) : ""}
      ${T(x + 22, 616, tl.sub, { size: 11.5, fill: "#7f93c4" })}
      ${tileGlyph(tl.glyph, x + 166, 566)}`;
    })
    .join("")}

  <!-- 底部 Dock -->
  <rect x="482" y="656" width="236" height="32" rx="16" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.09)" stroke-width="1"/>
  ${[0, 1, 2, 3, 4].map((i) => (i === 0 ? rr(512 + i * 42 - 4, 668, 22, 8, 4, "#6c8bff") : circle(512 + i * 42 + 7, 672, 4, "#5c6fa0"))).join("")}

  <!-- 玻璃反光 -->
  <path d="M ${sx} ${sy} H 580 L 320 ${sy + sh} H ${sx} Z" fill="#ffffff" opacity="0.03"/>
</g>
`,
    "中控 HMI 原创插画：长屏桌面、地图卡片、媒体与空调卡片和常驻底栏",
  );
}

/* ------------------------------------------------------------------ */
/* 03 · HUD HEAD-UP DISPLAY                                            */
/* ------------------------------------------------------------------ */
export function plateHud() {
  const id = "p3";
  const accent = "#38bdf8";
  const blue = "#6c8bff";

  // AR 导航箭头（透视缩放）
  const chevrons = [
    { y: 742, s: 1.05, o: 0.95 },
    { y: 664, s: 0.84, o: 0.86 },
    { y: 600, s: 0.66, o: 0.74 },
    { y: 550, s: 0.5, o: 0.62 },
    { y: 512, s: 0.38, o: 0.5 },
    { y: 482, s: 0.28, o: 0.4 },
    { y: 460, s: 0.2, o: 0.3 },
  ];

  const centerDashes = [
    { y: 372, len: 8, w: 3 },
    { y: 398, len: 11, w: 3.5 },
    { y: 432, len: 16, w: 4 },
    { y: 478, len: 22, w: 4.5 },
    { y: 540, len: 32, w: 5 },
    { y: 624, len: 46, w: 5.5 },
    { y: 736, len: 64, w: 6.5 },
  ];

  // 路侧灯点
  const roadLights = [];
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const y = 360 + t * t * 380 + t * 30;
    const xL = 548 - t * 440 - t * t * 60;
    const xR = 652 + t * 440 + t * t * 60;
    const r = 1.6 + t * 2.6;
    const o = 0.25 + t * 0.55;
    roadLights.push(circle(xL, y, r, "#7dd3fc", `opacity="${o}"`));
    roadLights.push(circle(xR, y, r, "#7dd3fc", `opacity="${o}"`));
  }

  const buildings = (() => {
    let s = "";
    const rects = [
      [28, 318, 62, 44], [96, 300, 44, 62], [146, 326, 58, 36], [212, 306, 38, 56],
      [258, 332, 70, 30], [336, 316, 44, 46], [388, 338, 52, 24],
      [760, 334, 54, 28], [822, 318, 40, 44], [868, 302, 52, 60], [928, 328, 62, 34],
      [998, 312, 40, 50], [1046, 330, 54, 32], [1108, 316, 64, 46],
    ];
    for (const [x, y, w, h] of rects) {
      s += rr(x, y, w, h, 3, "#0a1228", 'stroke="#1c2c52" stroke-width="1"');
      // 窗灯
      for (let wy = y + 8; wy < y + h - 6; wy += 10) {
        for (let wx = x + 8; wx < x + w - 6; wx += 12) {
          if ((wx + wy) % 3 === 0) s += rr(wx, wy, 4, 4, 1, "#7dd3fc", 'opacity="0.35"');
        }
      }
    }
    return s;
  })();

  return svgDoc(
    `
${frame(id, { accent, accent2: blue, num: "03", en: "HEAD-UP DISPLAY", zh: "HUD", bgA: "#050914", bgB: "#0a1327" })}
<defs>
  <linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#040812"/>
    <stop offset="0.62" stop-color="#0a1734"/>
    <stop offset="1" stop-color="#122552"/>
  </linearGradient>
  <linearGradient id="${id}-road" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0c1a38"/>
    <stop offset="0.45" stop-color="#091326"/>
    <stop offset="1" stop-color="#060c1a"/>
  </linearGradient>
  <linearGradient id="${id}-arrow" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#b7e7ff"/>
    <stop offset="0.5" stop-color="#38bdf8"/>
    <stop offset="1" stop-color="#4f6cff"/>
  </linearGradient>
  <linearGradient id="${id}-card" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0c1834"/>
    <stop offset="1" stop-color="#081126"/>
  </linearGradient>
  <radialGradient id="${id}-horizon" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#38bdf8" stop-opacity="0.55"/>
    <stop offset="0.45" stop-color="#2338c9" stop-opacity="0.3"/>
    <stop offset="1" stop-color="#2338c9" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="${id}-vignette" cx="0.5" cy="0.46" r="0.72">
    <stop offset="0.52" stop-color="#000000" stop-opacity="0"/>
    <stop offset="1" stop-color="#000000" stop-opacity="0.62"/>
  </radialGradient>
  <clipPath id="${id}-scene"><rect x="0" y="82" width="1200" height="676" rx="0"/></clipPath>
</defs>

<g clip-path="url(#${id}-scene)">
  <!-- 夜空与地平线 -->
  <rect x="0" y="82" width="1200" height="330" fill="url(#${id}-sky)"/>
  <ellipse cx="600" cy="352" rx="560" ry="150" fill="url(#${id}-horizon)"/>
  <ellipse cx="600" cy="340" rx="260" ry="60" fill="url(#${id}-horizon)" opacity="0.8"/>
  ${buildings}
  <rect x="0" y="356" width="1200" height="4" fill="#38bdf8" opacity="0.12"/>

  <!-- 路面 -->
  <polygon points="556,350 644,350 1180,800 20,800" fill="url(#${id}-road)"/>
  <polygon points="556,350 572,350 250,800 20,800" fill="#0b1730" opacity="0.55"/>
  <polygon points="628,350 644,350 1180,800 950,800" fill="#0b1730" opacity="0.55"/>

  <!-- 车道线 -->
  <path d="M 552 350 C 480 458 330 620 96 800" fill="none" stroke="#4f6cff" stroke-width="14" opacity="0.2" filter="url(#${id}-blur-s)"/>
  <path d="M 552 350 C 480 458 330 620 96 800" fill="none" stroke="#7fa0ff" stroke-width="4.5" stroke-linecap="round" opacity="0.9"/>
  <path d="M 648 350 C 720 458 870 620 1104 800" fill="none" stroke="#4f6cff" stroke-width="14" opacity="0.2" filter="url(#${id}-blur-s)"/>
  <path d="M 648 350 C 720 458 870 620 1104 800" fill="none" stroke="#7fa0ff" stroke-width="4.5" stroke-linecap="round" opacity="0.9"/>
  ${centerDashes.map((d) => line(600, d.y, 600, d.y + d.len, "#cfe0ff", d.w, 'opacity="0.42" stroke-linecap="round"')).join("")}
  ${roadLights.join("")}

  <!-- AR 导航箭头 -->
  ${chevrons
    .map(
      (c, i) => `
    <g transform="translate(600,${c.y}) scale(${c.s})" opacity="${c.o}">
      ${i < 2 ? `<path d="M -44 22 L 0 -20 L 44 22 L 44 42 L 0 0 L -44 42 Z" fill="url(#${id}-arrow)" opacity="0.55" filter="url(#${id}-blur-s)"/>` : ""}
      <path d="M -44 22 L 0 -20 L 44 22 L 44 42 L 0 0 L -44 42 Z" fill="url(#${id}-arrow)"/>
    </g>`,
    )
    .join("")}

  <!-- 挡风玻璃边缘暗角 -->
  <rect x="0" y="82" width="1200" height="718" fill="url(#${id}-vignette)"/>
  <path d="M 0 84 H 520 L 240 800 H 0 Z" fill="#ffffff" opacity="0.025"/>
</g>

<!-- 顶部转向卡片 -->
<rect x="420" y="104" width="360" height="112" rx="28" fill="rgba(7,13,28,0.84)" stroke="rgba(125,211,252,0.4)" stroke-width="1.5"/>
<rect x="438" y="122" width="76" height="76" rx="20" fill="rgba(56,189,248,0.14)" stroke="rgba(56,189,248,0.4)" stroke-width="1.2"/>
<path d="M 464 184 V 158 Q 464 146 476 146 H 494" fill="none" stroke="#9ce5ff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M 482 132 L 500 146 L 482 160 Z" fill="#9ce5ff"/>
${T(534, 164, "300 m", { size: 40, weight: 700, fill: "#f4f9ff", ls: -0.5 })}
${T(534, 198, "右转进入 世纪大道", { size: 17, fill: "#c6d5f5", weight: 500 })}
<g transform="translate(742,140)">
  ${[0, 1, 2].map((i) => rr(0, i * 22, 8, 16, 4, i === 0 ? "#38bdf8" : "rgba(125,211,252,0.25)")).join("")}
</g>

<!-- 车速 -->
<g>
  ${T(176, 602, "62", { size: 136, weight: 700, fill: "#38bdf8", opacity: "0.6", extra: 'filter="url(#p3-blur-s)"' })}
  ${T(176, 602, "62", { size: 136, weight: 700, fill: "#f6faff", ls: -3 })}
  ${T(182, 640, "km/h", { size: 22, fill: "#9fb4e0", weight: 500, ls: 2 })}
  ${pill(250, 486, 150, 34, "ACC · 80 km/h", { fill: "rgba(56,189,248,0.12)", stroke: "rgba(56,189,248,0.42)", color: "#9ce5ff", size: 11.5, ls: 0.8 })}
  ${T(182, 692, "LANE KEEP · ACTIVE", { size: 10.5, fill: "#6f8fc4", ls: 1.8, weight: 600 })}
</g>

<!-- 限速牌 -->
<g transform="translate(922,516)">
  ${circle(0, 0, 50, "#f4f6fb", 'stroke="#ef5c5c" stroke-width="11"')}
  ${T(0, 16, "50", { size: 46, fill: "#12141c", anchor: "middle", weight: 700 })}
  ${T(0, 76, "LIMIT", { size: 10, fill: "#7f93c4", anchor: "middle", ls: 2.4, weight: 700 })}
</g>

<!-- 角落辅助信息 -->
${pill(158, 136, 176, 34, "HUD · AR NAV ON", { fill: "rgba(8,14,30,0.72)", stroke: "rgba(125,211,252,0.35)", color: "#9ce5ff", size: 11, ls: 1.6 })}
${pill(1000, 706, 204, 36, "ETA 09:52 · 1.2 km", { fill: "rgba(8,14,30,0.72)", stroke: "rgba(255,255,255,0.16)", color: "#dbe6ff", size: 12, ls: 0.6 })}
`,
    "HUD 抬头显示原创插画：AR 导航箭头、车速、限速牌与转向卡片",
  );
}

/* ------------------------------------------------------------------ */
/* 04 · 多屏 MULTI-SCREEN                                              */
/* ------------------------------------------------------------------ */
export function plateMultiScreen() {
  const id = "p4";
  const accent = "#a78bfa";
  const blue = "#6c8bff";

  const label = (cx, cy, w, text, color = "#c9d4f5", dotColor = accent) =>
    rr(cx - w / 2, cy - 14, w, 28, 14, "rgba(10,14,30,0.9)", `stroke="rgba(167,139,250,0.35)" stroke-width="1"`) +
    circle(cx - w / 2 + 15, cy, 3.5, dotColor) +
    T(cx - w / 2 + 25, cy + 4, text, { size: 11, fill: color, weight: 600, ls: 1.2 });

  const waveBars = [10, 18, 26, 14, 30, 20, 12, 24, 32, 16, 10, 22, 28, 14, 18, 30, 12, 20];

  const screenFrame = (x, y, w, h, r = 22) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#0b1228" stroke="rgba(167,139,250,0.5)" stroke-width="1.6"/>
     <rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" rx="${r - 4}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>`;

  return svgDoc(
    `
${frame(id, { accent, accent2: blue, num: "04", en: "MULTI-SCREEN", zh: "多屏", bgA: "#080a16", bgB: "#0e1026" })}
<defs>
  <linearGradient id="${id}-screen" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#101a3a"/>
    <stop offset="1" stop-color="#0a1024"/>
  </linearGradient>
  <linearGradient id="${id}-map" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#6c8bff"/>
    <stop offset="1" stop-color="#7dd3fc"/>
  </linearGradient>
  <linearGradient id="${id}-video" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#8b5cf6"/>
    <stop offset="1" stop-color="#ec4899"/>
  </linearGradient>
  <clipPath id="${id}-s2"><rect x="462" y="170" width="296" height="180" rx="22"/></clipPath>
</defs>

<!-- 车身俯视示意轮廓 -->
<rect x="150" y="104" width="900" height="606" rx="150" fill="rgba(255,255,255,0.018)" stroke="#2c3766" stroke-width="2"/>
<rect x="178" y="130" width="844" height="554" rx="128" fill="none" stroke="#1e284b" stroke-width="1" stroke-dasharray="4 10"/>
<text x="600" y="132" font-family="Roboto, 'PingFang SC', Arial, sans-serif" font-size="10.5" font-weight="700" fill="#6f7ea6" letter-spacing="2.2" text-anchor="middle">VEHICLE TOP VIEW · 座舱俯视示意</text>

<!-- 前排区域与后排区域 -->
<rect x="190" y="150" width="820" height="222" rx="40" fill="rgba(108,139,255,0.045)" stroke="rgba(108,139,255,0.2)" stroke-width="1" stroke-dasharray="2 8"/>
<rect x="228" y="436" width="744" height="218" rx="40" fill="rgba(167,139,250,0.045)" stroke="rgba(167,139,250,0.22)" stroke-width="1" stroke-dasharray="2 8"/>
${T(214, 168, "FRONT ZONE · 前排", { size: 9.5, fill: "#5f76ad", ls: 2, weight: 700 })}
${T(250, 644, "REAR ZONE · 后排", { size: 9.5, fill: "#6f62a8", ls: 2, weight: 700 })}

<!-- 座椅示意 -->
<rect x="252" y="372" width="124" height="52" rx="22" fill="rgba(255,255,255,0.025)" stroke="#2a3560" stroke-width="1.2" stroke-dasharray="5 6"/>
<rect x="820" y="372" width="124" height="52" rx="22" fill="rgba(255,255,255,0.025)" stroke="#2a3560" stroke-width="1.2" stroke-dasharray="5 6"/>
<rect x="330" y="664" width="540" height="26" rx="13" fill="rgba(255,255,255,0.02)" stroke="#2a3560" stroke-width="1" stroke-dasharray="5 6"/>

<!-- 方向盘暗示 -->
<circle cx="317" cy="262" r="112" fill="none" stroke="#3f4f8c" stroke-width="10" opacity="0.28"/>
<circle cx="317" cy="262" r="46" fill="none" stroke="#3f4f8c" stroke-width="6" opacity="0.2"/>

<!-- 01 主驾仪表 -->
${screenFrame(205, 190, 225, 135)}
${path(arcPath(272, 262, 36, -120, 100), "none", 'stroke="#6c8bff" stroke-width="6" stroke-linecap="round"')}
${path(arcPath(362, 262, 36, -100, 120), "none", 'stroke="#2dd4bf" stroke-width="6" stroke-linecap="round"')}
${T(317, 256, "88", { size: 36, weight: 700, fill: "#f2f6ff", anchor: "middle" })}
${T(317, 276, "km/h", { size: 10, fill: "#8fa3d2", anchor: "middle", ls: 1.2 })}
${rr(290, 296, 54, 6, 3, "#22335f")}${rr(290, 296, 36, 6, 3, "#6c8bff")}
${label(317, 358, 128, "01 主驾 · 仪表", "#d9e2ff")}

<!-- 02 中控 -->
${screenFrame(462, 170, 296, 180)}
<g clip-path="url(#${id}-s2)">
  <rect x="462" y="170" width="296" height="180" fill="url(#${id}-screen)"/>
  <path d="M 470 300 C 540 280 560 220 640 224 S 700 196 748 190" fill="none" stroke="#1c2c54" stroke-width="10" stroke-linecap="round"/>
  <path d="M 520 350 C 530 280 500 240 540 170" fill="none" stroke="#1c2c54" stroke-width="8" stroke-linecap="round"/>
  <path d="M 486 312 C 540 286 562 228 632 228 S 700 202 736 192" fill="none" stroke="url(#${id}-map)" stroke-width="16" stroke-linecap="round" opacity="0.25" filter="url(#${id}-blur-s)"/>
  <path d="M 486 312 C 540 286 562 228 632 228 S 700 202 736 192" fill="none" stroke="url(#${id}-map)" stroke-width="6" stroke-linecap="round"/>
  ${circle(486, 312, 7, "#f4f8ff")}${circle(736, 192, 10, "#7dd3fc", 'stroke="#0b1228" stroke-width="3"')}
  <rect x="476" y="182" width="118" height="62" rx="14" fill="rgba(8,14,30,0.85)" stroke="rgba(255,255,255,0.12)"/>
  ${T(490, 202, "18 min", { size: 18, weight: 600, fill: "#f2f6ff" })}
  ${T(490, 220, "9.2 km · 最快", { size: 9.5, fill: "#8fa3d2" })}
  ${rr(560, 326, 100, 6, 3, "rgba(255,255,255,0.16)")}
</g>
${label(610, 376, 148, "02 中控 · 主屏", "#d9e2ff")}

<!-- 03 副驾 -->
${screenFrame(790, 194, 215, 130)}
<rect x="818" y="220" width="70" height="78" rx="12" fill="url(#${id}-video)"/>
${path("M 846 246 L 864 260 L 846 274 Z", "#ffffff")}
${T(900, 242, "MOVIE", { size: 10, fill: "#b9c7ff", ls: 1.8, weight: 700 })}
${T(900, 262, "副驾娱乐", { size: 12.5, fill: "#e3eaff", weight: 500 })}
${rr(900, 274, 80, 5, 2.5, "#22335f")}${rr(900, 274, 46, 5, 2.5, "#a78bfa")}
${rr(818, 306, 162, 5, 2.5, "#1a2748")}${rr(818, 306, 70, 5, 2.5, "#38bdf8")}
${label(897, 346, 142, "03 副驾 · 娱乐", "#d9e2ff")}

<!-- 04 后排左 -->
${screenFrame(262, 482, 246, 140)}
<rect x="280" y="500" width="62" height="62" rx="14" fill="url(#${id}-video)"/>
${path("M 304 518 L 320 531 L 304 544 Z", "#ffffff")}
${T(356, 516, "RADIO", { size: 10, fill: "#b9c7ff", ls: 1.8, weight: 700 })}
${T(356, 536, "后排独立音源", { size: 12, fill: "#e3eaff" })}
${waveBars.map((h, i) => rr(282 + i * 12, 604 - h, 6, h, 3, i % 4 === 0 ? "#38bdf8" : "#6c8bff", `opacity="${i < 12 ? 0.95 : 0.45}"`)).join("")}
${label(385, 458, 150, "04 后排左 · 媒体", "#d9e2ff")}

<!-- 05 后排控制 -->
${screenFrame(532, 468, 136, 166)}
${T(600, 512, "22°", { size: 34, weight: 600, fill: "#f2f6ff", anchor: "middle" })}
${T(600, 530, "CLIMATE", { size: 8.5, fill: "#8fa3d2", anchor: "middle", ls: 1.6, weight: 700 })}
<g transform="translate(600,562)">
  ${path("M-20 -6 C-20 -18 -8 -24 2 -22 L2 -12 C-4 -13 -10 -10 -10 -4 Z", "#3b4f88")}
  ${path("M-18 8 H18 V14 H-18 Z", "#22335f")}${path("M-12 16 V22 M0 16 V22 M12 16 V22", "none", 'stroke="#4f66a8" stroke-width="3" stroke-linecap="round"')}
</g>
${[10, 16, 22, 14, 8].map((h, i) => rr(560 + i * 14, 610 - h, 7, h, 3.5, i < 3 ? "#a78bfa" : "#2c3d6b")).join("")}
${label(600, 452, 150, "05 后排控制屏", "#d9e2ff")}

<!-- 06 后排右 -->
${screenFrame(792, 482, 220, 140)}
<rect x="810" y="500" width="74" height="76" rx="14" fill="url(#${id}-video)"/>
${path("M 838 524 L 858 538 L 838 552 Z", "#ffffff")}
${T(900, 520, "VIDEO", { size: 10, fill: "#b9c7ff", ls: 1.8, weight: 700 })}
${T(900, 540, "共享观影中", { size: 12, fill: "#e3eaff" })}
${rr(900, 554, 84, 5, 2.5, "#22335f")}${rr(900, 554, 58, 5, 2.5, "#a78bfa")}
${T(810, 604, "SYNC · 与中控同步", { size: 9, fill: "#6f83b5", ls: 1.2 })}
${label(902, 458, 140, "06 后排右 · 娱乐", "#d9e2ff")}

<!-- 跨屏流向虚线 -->
<g fill="none" stroke="#a78bfa" stroke-width="2" stroke-dasharray="3 7" stroke-linecap="round" opacity="0.85">
  <path d="M 610 350 C 610 420 400 408 398 448"/>
  <path d="M 610 350 C 610 440 892 404 892 450"/>
  <path d="M 610 350 C 606 400 600 410 600 438"/>
  <path d="M 438 250 C 446 250 452 250 460 250"/>
</g>
${circle(610, 352, 4, accent)}${circle(398, 452, 4, accent)}${circle(892, 454, 4, accent)}${circle(600, 440, 4, accent)}
${pill(506, 404, 76, 24, "MEDIA", { fill: "rgba(10,14,30,0.92)", stroke: "rgba(167,139,250,0.5)", color: "#d3c6ff", size: 9.5, ls: 1.4 })}
${pill(600, 410, 84, 24, "CLIMATE", { fill: "rgba(10,14,30,0.92)", stroke: "rgba(167,139,250,0.5)", color: "#d3c6ff", size: 9.5, ls: 1.4 })}
${pill(728, 406, 74, 24, "VIDEO", { fill: "rgba(10,14,30,0.92)", stroke: "rgba(167,139,250,0.5)", color: "#d3c6ff", size: 9.5, ls: 1.4 })}

<!-- 图例 -->
<g transform="translate(0,0)">
  ${circle(468, 722, 4, accent)}${T(480, 726, "SHARED · 跨屏流转", { size: 10, fill: "#93a1c9", ls: 1.2, weight: 600 })}
  ${circle(668, 722, 4, "#38bdf8")}${T(680, 726, "PRIVATE · 独立使用", { size: 10, fill: "#93a1c9", ls: 1.2, weight: 600 })}
</g>
`,
    "多屏座舱原创插画：主驾仪表、中控、副驾娱乐与后排屏幕的角色分工和跨屏流转",
  );
}

/* ------------------------------------------------------------------ */
/* 05 · 动效 MOTION & FEEDBACK                                         */
/* ------------------------------------------------------------------ */
export function plateMotion() {
  const id = "p5";
  const accent = "#34d399";
  const cyan = "#38bdf8";

  const diamond = (x, y, fill = "#eaf2ff") =>
    `<rect x="${x - 6}" y="${y - 6}" width="12" height="12" rx="2.5" transform="rotate(45 ${x} ${y})" fill="${fill}" stroke="rgba(10,16,30,0.9)" stroke-width="1.5"/>`;

  // 曲线网格
  let grid = "";
  for (let i = 0; i <= 8; i++) {
    const x = 130 + (i * 380) / 8;
    grid += line(x, 176, x, 380, "#1d2c4f", 1, `opacity="${i % 4 === 0 ? 0.9 : 0.45}"`);
  }
  for (let i = 0; i <= 5; i++) {
    const y = 176 + (i * 204) / 5;
    grid += line(130, y, 510, y, "#1d2c4f", 1, `opacity="${i % 5 === 0 ? 0.9 : 0.45}"`);
  }

  const tracks = [
    { name: "PRESS", y: 540, bar: [260, 64], color: "#34d399", keys: [260, 324] },
    { name: "RIPPLE", y: 584, bar: [308, 292], color: "#38bdf8", keys: [308, 600] },
    { name: "SLIDE", y: 628, bar: [392, 330], color: "#6c8bff", keys: [392, 722] },
    { name: "SETTLE", y: 672, bar: [526, 196], color: "#fbbf24", keys: [526, 722] },
  ];

  return svgDoc(
    `
${frame(id, { accent, accent2: cyan, num: "05", en: "MOTION & FEEDBACK", zh: "动效", bgA: "#070d17", bgB: "#0a1424" })}
<defs>
  <linearGradient id="${id}-curve" x1="0" y1="1" x2="1" y2="0">
    <stop offset="0" stop-color="#2338c9"/>
    <stop offset="0.5" stop-color="#34d399"/>
    <stop offset="1" stop-color="#7dd3fc"/>
  </linearGradient>
  <linearGradient id="${id}-bar1" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#7dd3fc"/>
  </linearGradient>
  <linearGradient id="${id}-bar2" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#6c8bff"/>
  </linearGradient>
  <linearGradient id="${id}-bar3" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#6c8bff"/><stop offset="1" stop-color="#34d399"/>
  </linearGradient>
  <linearGradient id="${id}-bar4" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#fbbf24"/><stop offset="1" stop-color="#fb923c"/>
  </linearGradient>
  <linearGradient id="${id}-card" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0e182c"/><stop offset="1" stop-color="#0a1222"/>
  </linearGradient>
  <radialGradient id="${id}-ripple" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#34d399" stop-opacity="0.35"/>
    <stop offset="1" stop-color="#34d399" stop-opacity="0"/>
  </radialGradient>
</defs>

<!-- 卡片 A：缓动曲线 -->
<rect x="80" y="104" width="470" height="328" rx="28" fill="url(#${id}-card)" stroke="#24345c" stroke-width="1.5"/>
${T(108, 142, "EASING CURVE · 缓动曲线", { size: 10.5, fill: "#8398c4", ls: 2, weight: 700 })}
${grid}
<line x1="130" y1="380" x2="510" y2="380" stroke="#3d5288" stroke-width="1.5"/>
<line x1="130" y1="176" x2="130" y2="380" stroke="#3d5288" stroke-width="1.5"/>
${/* 控制柄 */ ""}
<line x1="130" y1="380" x2="213.6" y2="176" stroke="#6d81b0" stroke-width="1.4" stroke-dasharray="4 5"/>
<line x1="510" y1="176" x2="266.8" y2="176" stroke="#6d81b0" stroke-width="1.4" stroke-dasharray="4 5"/>
${circle(213.6, 176, 5.5, "#0e182c", 'stroke="#38bdf8" stroke-width="2"')}
${circle(266.8, 176, 5.5, "#0e182c", 'stroke="#fbbf24" stroke-width="2"')}
<path d="M 130 380 C 213.6 176 266.8 176 510 176" fill="none" stroke="url(#${id}-curve)" stroke-width="18" stroke-linecap="round" opacity="0.25" filter="url(#${id}-blur-s)"/>
<path d="M 130 380 C 213.6 176 266.8 176 510 176" fill="none" stroke="url(#${id}-curve)" stroke-width="5" stroke-linecap="round"/>
<line x1="260" y1="198" x2="260" y2="380" stroke="#9fb6dd" stroke-width="1.2" stroke-dasharray="3 5" opacity="0.6"/>
<line x1="130" y1="198" x2="260" y2="198" stroke="#9fb6dd" stroke-width="1.2" stroke-dasharray="3 5" opacity="0.6"/>
${circle(260, 198, 13, "rgba(52,211,153,0.2)")}${circle(260, 198, 6, "#eafff6", 'stroke="#34d399" stroke-width="3"')}
${T(130, 402, "0 ms", { size: 10.5, fill: "#7f93c4" })}
${T(510, 402, "320 ms", { size: 10.5, fill: "#7f93c4", anchor: "end" })}
${T(108, 420, "cubic-bezier(0.22, 1, 0.36, 1) · 320ms", { size: 12, fill: "#a9c0e6", mono: true })}

<!-- 卡片 B：状态反馈 -->
<rect x="580" y="104" width="540" height="328" rx="28" fill="url(#${id}-card)" stroke="#24345c" stroke-width="1.5"/>
${T(608, 142, "FEEDBACK · 状态反馈", { size: 10.5, fill: "#8398c4", ls: 2, weight: 700 })}
<circle cx="850" cy="262" r="150" fill="url(#${id}-ripple)"/>
${[128, 102, 78, 56].map((r, i) => circle(850, 262, r, "none", `stroke="#34d399" stroke-width="${i === 0 ? 1.2 : 1.8}" opacity="${0.12 + i * 0.1}" stroke-dasharray="${i % 2 ? "2 7" : "none"}"`)).join("")}
<!-- 开关 -->
<rect x="766" y="224" width="168" height="76" rx="38" fill="rgba(52,211,153,0.14)" stroke="#34d399" stroke-width="2"/>
${circle(820, 262, 30, "#34d399", 'opacity="0.16"')}
${circle(846, 262, 30, "#34d399", 'opacity="0.32"')}
${circle(896, 262, 30, "#ecfdf5", 'stroke="#34d399" stroke-width="2"')}
${T(792, 267, "ON", { size: 15, weight: 700, fill: "#a7f3d0", ls: 1.5 })}
${/* 错峰条形 */ ""}
${[0, 1, 2].map((i) => {
  const x = 612;
  const y = 360 + i * 20;
  const off = i * 36;
  return `<rect x="${x}" y="${y}" width="476" height="9" rx="4.5" fill="rgba(255,255,255,0.05)"/><rect x="${x + off}" y="${y}" width="${130 + i * 40}" height="9" rx="4.5" fill="url(#${id}-bar1)" opacity="${1 - i * 0.22}"/><circle cx="${x + off}" cy="${y + 4.5}" r="6" fill="none" stroke="#34d399" stroke-width="1.6" opacity="${0.8 - i * 0.2}"/>`;
}).join("")}
${T(1088, 346, "STAGGER 40ms", { size: 9.5, fill: "#6f83b5", anchor: "end", ls: 1.4, weight: 600 })}

<!-- 卡片 C：关键帧时间线 -->
<rect x="80" y="456" width="1040" height="244" rx="28" fill="url(#${id}-card)" stroke="#24345c" stroke-width="1.5"/>
${T(108, 494, "KEYFRAMES · 时间线", { size: 10.5, fill: "#8398c4", ls: 2, weight: 700 })}
${pill(1040, 490, 118, 26, "60 FPS · 240ms", { fill: "rgba(52,211,153,0.1)", stroke: "rgba(52,211,153,0.38)", color: "#9ff0d6", size: 10, ls: 0.8 })}
${/* 轨道底色 */ ""}
<rect x="210" y="516" width="870" height="170" rx="14" fill="rgba(255,255,255,0.02)"/>
${tracks
  .map((tr) => {
    const [bx, bw] = tr.bar;
    const grad = tr.name === "PRESS" ? "bar1" : tr.name === "RIPPLE" ? "bar2" : tr.name === "SLIDE" ? "bar3" : "bar4";
    return `
    ${T(108, tr.y + 4, tr.name, { size: 11, fill: "#95a9d2", ls: 1.8, weight: 700 })}
    ${line(210, tr.y, 1080, tr.y, "#1f2e50", 1.5)}
    ${rr(bx, tr.y - 7, bw, 14, 7, `url(#${id}-${grad})`, 'opacity="0.9"')}
    ${rr(bx, tr.y - 12, bw, 24, 12, `url(#${id}-${grad})`, 'opacity="0.16"')}
    ${tr.keys.map((kx) => diamond(kx, tr.y)).join("")}`;
  })
  .join("")}
${/* 涟漪扩展点 */ ""}
${[356, 392, 428, 464].map((cx, i) => circle(cx, 584, 5 + i * 2.4, "none", `stroke="#38bdf8" stroke-width="1.4" opacity="${0.5 - i * 0.1}"`)).join("")}
${/* 播放头 */ ""}
<line x1="640" y1="510" x2="640" y2="692" stroke="#f472b6" stroke-width="8" opacity="0.2" filter="url(#${id}-blur-s)"/>
<line x1="640" y1="510" x2="640" y2="692" stroke="#f472b6" stroke-width="2"/>
${path("M 632 510 H 648 L 640 522 Z", "#f472b6")}
${pill(640, 700, 76, 22, "240 ms", { fill: "rgba(244,114,182,0.16)", stroke: "rgba(244,114,182,0.5)", color: "#ffc4e3", size: 10, ls: 0.4 })}
${T(210, 700, "0 ms", { size: 10, fill: "#6f83b5" })}
${T(1080, 700, "800 ms", { size: 10, fill: "#6f83b5", anchor: "end" })}
`,
    "动效设计原创插画：缓动曲线、状态反馈开关与关键帧时间线",
  );
}
