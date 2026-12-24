#!/usr/bin/env node
// Draws the animated banners under assets/: the profile header, the open-source
// star banner and the footer. Each one comes in a wide and a narrow (phone)
// layout and in a light and a dark theme, so the README can pick the right file
// with <picture> media queries.
//
//   node scripts/build-banners.mjs
//
// No dependencies. Edit the copy in the "content" block and run it again.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ASSETS = join(dirname(fileURLToPath(import.meta.url)), "..", "assets");

const THEMES = {
  dark: {
    canvas: "#0B0F17", frame: "#212B3B", hero: "#141C2B", tile: "#121824", line: "#243044",
    pill: "#17253B", pillLine: "#27416B", accent: "#58A6FF", glow: 0.13,
    hi: "#F3F6FC", mid: "#B8C4D4", muted: "#7A899E", name2: "#7D8B9F",
    chip: "#182131", chipLine: "#2A3850", track: "#1B2435",
    good: "#3FE08A", goodBg: "#102921", goodLine: "#1E5240", bad: "#FF6B6B",
    star: "#F2C14E", starBg: "#2A2212", starLine: "#5C4A1C",
  },
  light: {
    canvas: "#F6F8FB", frame: "#D8E0EC", hero: "#FFFFFF", tile: "#FFFFFF", line: "#DCE3EE",
    pill: "#EFF6FF", pillLine: "#BFDBFE", accent: "#2563EB", glow: 0.07,
    hi: "#0F172A", mid: "#334155", muted: "#64748B", name2: "#64748B",
    chip: "#F1F5F9", chipLine: "#CBD5E1", track: "#E2E8F0",
    good: "#16A34A", goodBg: "#ECFDF3", goodLine: "#BBF7D0", bad: "#EF4444",
    star: "#D97706", starBg: "#FFF7E6", starLine: "#FCD9A0",
  },
};

const SANS = `'Segoe UI', 'Apple SD Gothic Neo', 'Malgun Gothic', -apple-system, sans-serif`;
const MONO = `'Consolas', 'SFMono-Regular', 'Menlo', monospace`;

// ---------------------------------------------------------------- content

const content = {
  label: "Jung Minkyu, AI-assisted systems builder across open source, games and fintech",
  pill: "AI-ASSISTED SYSTEMS BUILDER",
  name: "Jung Minkyu",
  nameKo: "정민규",
  lead: "Building across Open Source, Games & Fintech with AI.",
  leadNarrow: ["Building across Open Source,", "Games & Fintech with AI."],
  body: ["Pushing beyond limits to adapt fast: ship real products,", "prove fixes with data, and keep services running."],
  chips: [["Open Source", 108], ["3D Games", 92], ["Fintech", 82], ["Docker & K8s Study", 152]],
  foot: "Seoul / Pangyo  |  SKALA 4th (862h)  |  B.S. Applied Software",
  footNarrow: "Seoul / Pangyo  |  SKALA 4th (862h)",
  tiles: [
    { kind: "bar", label: "TICK LATENCY", context: "100 PLAYERS", value: "28.7ms", badge: "-94.6%",
      sub: "Server Room Simulator (537ms → 28.7ms)", subNarrow: "537ms → 28.7ms" },
    { kind: "live", label: "LIVE SERVICE", context: "WARHOP", value: "281", badge: "LIVE",
      sub: "Sign-ups on Cloudflare Pages + EC2", subNarrow: "Warhop sign-ups" },
    { kind: "stars", label: "OPEN SOURCE", context: "DEC 2026", value: "2 Apps", badge: "GPL-3.0",
      sub: "PawMill v1.0 and Decorate Folder v2.0", subNarrow: "PawMill, Decorate Folder" },
    { kind: "pulse", label: "DEPLOY SAFETY", context: "D-MIN", value: "300s Gate", badge: null,
      sub: "OOMKill fix, New-Pod Auto-Rollback", subNarrow: "Auto-rollback on EKS" },
  ],
  star: {
    kicker: "OPEN SOURCE",
    title: "Free Windows apps, built in the open",
    titleNarrow: ["Free Windows apps,", "built in the open"],
    body: "No account, no ads, no telemetry. If one of them makes your desktop nicer, a star helps the next person find it.",
    bodyNarrow: ["No account, no ads, no telemetry.", "A star helps the next person find it."],
    cta: "Give it a star",
  },
  footer: {
    line: "Thanks for stopping by",
    sub: "Cards refresh nightly. Stars, issues and pull requests are always welcome.",
    subNarrow: ["Cards refresh nightly.", "Stars and issues are welcome."],
  },
};

// ---------------------------------------------------------------- helpers

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const n = (v) => Number(v.toFixed(2));

function text(x, y, s, { size, weight = 400, fill, family, anchor, spacing } = {}) {
  const attrs = [`x="${n(x)}"`, `y="${n(y)}"`, `font-size="${size}"`, `font-weight="${weight}"`, `fill="${fill}"`];
  if (family) attrs.push(`font-family="${family}"`);
  if (anchor) attrs.push(`text-anchor="${anchor}"`);
  if (spacing) attrs.push(`letter-spacing="${spacing}"`);
  return `<text ${attrs.join(" ")}>${esc(s)}</text>`;
}

function starPath(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.42;
    pts.push(`${n(cx + rr * Math.cos(a))},${n(cy + rr * Math.sin(a))}`);
  }
  return `M${pts.join(" L")} Z`;
}

// A row of stars that light up one after another.
function starRow(x, cy, count, r, gap, fill, dur = 3.5) {
  let out = "";
  for (let i = 0; i < count; i++) {
    const values = Array.from({ length: count + 1 }, (_, k) => (k === i ? "1" : "0.28")).join(";");
    out += `<path d="${starPath(x + r + i * (2 * r + gap), cy, r)}" fill="${fill}" opacity="0.28">` +
      `<animate attributeName="opacity" values="${values}" dur="${dur}s" repeatCount="indefinite"/></path>`;
  }
  return out;
}

// Small twinkling stars scattered over a banner.
function sparkles(points, fill) {
  return points.map(([x, y, r, begin]) =>
    `<path d="${starPath(x, y, r)}" fill="${fill}" opacity="0.2">` +
    `<animate attributeName="opacity" values="0.15;0.95;0.15" dur="2.8s" begin="${begin}s" repeatCount="indefinite"/></path>`).join("");
}

function open(w, h, label, id, t, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(label)}">
  <title>${esc(label)}</title>
  <defs>
    <clipPath id="clip-${id}"><rect width="${w}" height="${h}" rx="22"/></clipPath>
    <radialGradient id="glow-${id}" cx="18%" cy="12%" r="65%">
      <stop offset="0%" stop-color="${t.accent}" stop-opacity="${t.glow}"/>
      <stop offset="100%" stop-color="${t.accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g clip-path="url(#clip-${id})" font-family="${SANS}">
    <rect width="${w}" height="${h}" rx="22" fill="${t.canvas}"/>
${body}
  </g>
  <rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="22" fill="none" stroke="${t.frame}" stroke-width="1"/>
</svg>
`;
}

// ---------------------------------------------------------------- header

function tile(t, d, x, y, w, h, narrow) {
  const pad = narrow ? 14 : 24;
  const lx = x + pad;
  const inner = w - pad * 2;
  const labelSize = narrow ? 10 : 11;
  const valueSize = narrow ? (d.value.length > 7 ? 23 : 27) : (d.value.length > 6 ? 34 : 36);
  const labelY = y + (narrow ? 26 : 30);
  const valueY = y + (narrow ? 62 : 78);
  const subY = y + (narrow ? 82 : 104);
  const animY = y + h - (narrow ? 22 : 28);
  const label = narrow ? d.label : `${d.label} / ${d.context}`;

  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${t.tile}" stroke="${t.line}" stroke-width="1"/>`;
  out += text(lx, labelY, label, { size: labelSize, weight: 700, fill: t.muted, family: MONO, spacing: 0.8 });
  out += text(lx, valueY, d.value, { size: valueSize, weight: 800, fill: t.hi, family: MONO });

  // Badge on the right of the big number (wide layout only, the narrow tile has no room).
  if (d.badge && !narrow) {
    const bw = d.kind === "stars" ? 76 : 64;
    const bx = x + w - pad - bw;
    const by = y + 52;
    const [bg, line, ink] = d.kind === "bar" ? [t.goodBg, t.goodLine, t.good]
      : d.kind === "stars" ? [t.starBg, t.starLine, t.star] : [t.pill, t.pillLine, t.accent];
    out += `<rect x="${bx}" y="${by}" width="${bw}" height="24" rx="12" fill="${bg}" stroke="${line}" stroke-width="1"/>`;
    if (d.kind === "live") {
      out += `<circle cx="${bx + 14}" cy="${by + 12}" r="3.2" fill="${ink}"><animate attributeName="opacity" values="1;0.3;1" dur="1.8s" repeatCount="indefinite"/></circle>`;
      out += text(bx + 40, by + 16, d.badge, { size: 11, weight: 700, fill: ink, family: MONO, anchor: "middle" });
    } else {
      out += text(bx + bw / 2, by + 16, d.badge, { size: 11.5, weight: 700, fill: ink, family: MONO, anchor: "middle" });
    }
  }
  out += text(lx, subY, narrow ? d.subNarrow : d.sub, { size: narrow ? 11.5 : 12, fill: t.muted });

  if (d.kind === "bar") {
    const short = n(inner * 0.16);
    out += `<rect x="${lx}" y="${animY}" width="${inner}" height="8" rx="4" fill="${t.track}"/>`;
    out += `<rect x="${lx}" y="${animY}" width="${inner}" height="8" rx="4" fill="${t.good}">` +
      `<animate attributeName="width" values="${inner};${inner};${short};${short};${inner}" keyTimes="0;0.15;0.45;0.88;1" dur="5.2s" repeatCount="indefinite"/>` +
      `<animate attributeName="fill" values="${t.bad};${t.bad};${t.good};${t.good};${t.bad}" keyTimes="0;0.15;0.45;0.88;1" dur="5.2s" repeatCount="indefinite"/></rect>`;
  } else if (d.kind === "live") {
    const heights = [10, 14, 18, 13, 20, 16, 23, 19];
    const bw = narrow ? 13 : 18;
    const gap = narrow ? 6 : 6;
    const base = animY + 12;
    heights.forEach((hh, i) => {
      const bx = lx + i * (bw + gap);
      const last = i >= heights.length - 2;
      const fill = i === heights.length - 1 ? t.good : t.accent;
      const op = last ? 1 : n(0.45 + i * 0.09);
      const alt = i === heights.length - 1 ? hh + 5 : hh - 7;
      out += `<rect x="${bx}" y="${base - hh}" width="${bw}" height="${hh}" rx="2" fill="${fill}" opacity="${op}">` +
        (last ? `<animate attributeName="height" values="${hh};${alt};${hh}" dur="${i % 2 ? 2.2 : 2.6}s" repeatCount="indefinite"/>` +
          `<animate attributeName="y" values="${base - hh};${base - alt};${base - hh}" dur="${i % 2 ? 2.2 : 2.6}s" repeatCount="indefinite"/>` : "") +
        `</rect>`;
    });
  } else if (d.kind === "stars") {
    out += starRow(lx, animY + 2, 5, narrow ? 7 : 8, narrow ? 6 : 7, t.star);
    if (!narrow) out += text(lx + 124, animY + 6, "Star them on GitHub", { size: 11.5, weight: 600, fill: t.muted, family: MONO });
  } else if (d.kind === "pulse") {
    const s = inner / 234;
    const pts = [[0, 0], [40, 0], [52, -14], [64, 10], [76, -6], [88, 0], [140, 0], [152, -12], [164, 8], [176, -4], [188, 0], [234, 0]];
    const dpath = pts.map(([px, py], i) => `${i ? "L" : "M"} ${n(lx + px * s)} ${n(animY + 4 + py)}`).join(" ");
    out += `<path d="${dpath}" fill="none" stroke="${t.good}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="280" stroke-dashoffset="280">` +
      `<animate attributeName="stroke-dashoffset" values="280;0;0;-280" keyTimes="0;0.45;0.78;1" dur="3.6s" repeatCount="indefinite"/></path>`;
  }
  return `    <g>${out}</g>`;
}

function chips(t, x, y, list, maxRight) {
  let out = "";
  let cx = x;
  let cy = y;
  for (const [label, w] of list) {
    if (cx + w > maxRight) { cx = x; cy += 36; }
    out += `<rect x="${cx}" y="${cy}" width="${w}" height="28" rx="8" fill="${t.chip}" stroke="${t.chipLine}" stroke-width="1"/>`;
    out += text(cx + w / 2, cy + 18, label, { size: 12, weight: 600, fill: t.mid, anchor: "middle" });
    cx += w + 8;
  }
  return { svg: out, bottom: cy + 28 };
}

function pill(t, x, y, w) {
  return `<rect x="${x}" y="${y}" width="${w}" height="28" rx="14" fill="${t.pill}" stroke="${t.pillLine}" stroke-width="1"/>` +
    `<circle cx="${x + 18}" cy="${y + 14}" r="4" fill="${t.good}"><animate attributeName="opacity" values="1;0.25;1" dur="2.1s" repeatCount="indefinite"/></circle>` +
    text(x + 30, y + 18.5, content.pill, { size: 11.5, weight: 700, fill: t.accent, spacing: 0.5 });
}

function headerWide(theme) {
  const t = THEMES[theme];
  const id = `header-${theme}`;
  let b = `    <rect x="24" y="24" width="548" height="328" rx="18" fill="${t.hero}" stroke="${t.line}" stroke-width="1"/>
    <rect x="24" y="24" width="548" height="328" rx="18" fill="url(#glow-${id})"/>
    ${pill(t, 52, 52, 236)}
    ${text(52, 138, content.name, { size: 48, weight: 800, fill: t.hi, spacing: -1.2 })}
    ${text(356, 136, content.nameKo, { size: 22, weight: 600, fill: t.name2 })}
    ${text(52, 182, content.lead, { size: 17, weight: 600, fill: t.mid })}
    ${text(52, 210, content.body[0], { size: 14, fill: t.muted })}
    ${text(52, 232, content.body[1], { size: 14, fill: t.muted })}
    ${chips(t, 52, 266, content.chips, 560).svg}
    ${text(52, 328, content.foot, { size: 11.5, weight: 500, fill: t.muted, family: MONO })}
`;
  const pos = [[588, 24], [890, 24], [588, 196], [890, 196]];
  content.tiles.forEach((d, i) => { b += tile(t, d, pos[i][0], pos[i][1], 286, 156, false) + "\n"; });
  return open(1200, 376, content.label, id, t, b);
}

function headerNarrow(theme) {
  const t = THEMES[theme];
  const id = `header-m-${theme}`;
  const W = 420;
  const row = chips(t, 36, 196, content.chips, W - 36);
  const heroH = row.bottom + 44 - 16;
  let b = `    <rect x="16" y="16" width="${W - 32}" height="${heroH}" rx="18" fill="${t.hero}" stroke="${t.line}" stroke-width="1"/>
    <rect x="16" y="16" width="${W - 32}" height="${heroH}" rx="18" fill="url(#glow-${id})"/>
    ${pill(t, 36, 36, 236)}
    ${text(W - 36, 55, content.nameKo, { size: 15, weight: 600, fill: t.name2, anchor: "end" })}
    ${text(36, 116, content.name, { size: 40, weight: 800, fill: t.hi, spacing: -1 })}
    ${text(36, 148, content.leadNarrow[0], { size: 15.5, weight: 600, fill: t.mid })}
    ${text(36, 170, content.leadNarrow[1], { size: 15.5, weight: 600, fill: t.mid })}
    ${row.svg}
    ${text(36, row.bottom + 26, content.footNarrow, { size: 11, weight: 500, fill: t.muted, family: MONO })}
`;
  const top = 16 + heroH + 14;
  const tw = (W - 32 - 14) / 2;
  const th = 128;
  const pos = [[16, top], [16 + tw + 14, top], [16, top + th + 14], [16 + tw + 14, top + th + 14]];
  content.tiles.forEach((d, i) => { b += tile(t, d, pos[i][0], pos[i][1], tw, th, true) + "\n"; });
  return open(W, top + th * 2 + 14 + 16, content.label, id, t, b);
}

// ---------------------------------------------------------------- star banner

function starBanner(theme, narrow) {
  const t = THEMES[theme];
  const s = content.star;
  const id = `star-${narrow ? "m-" : ""}${theme}`;
  const W = narrow ? 420 : 1200;
  const H = narrow ? 206 : 132;
  const label = `${s.title}. ${s.body}`;
  let b = `    <rect x="0" y="0" width="${W}" height="${H}" fill="url(#glow-${id})"/>\n`;
  const kickerW = 124;
  const kicker = (x, y) =>
    `<rect x="${x}" y="${y}" width="${kickerW}" height="26" rx="13" fill="${t.starBg}" stroke="${t.starLine}" stroke-width="1"/>` +
    `<path d="${starPath(x + 17, y + 13, 6)}" fill="${t.star}"><animate attributeName="opacity" values="1;0.35;1" dur="2.2s" repeatCount="indefinite"/></path>` +
    text(x + 30, y + 17.5, s.kicker, { size: 11.5, weight: 700, fill: t.star, family: MONO, spacing: 0.8 });
  if (narrow) {
    b += `    ${kicker(28, 26)}
    ${text(28, 86, s.titleNarrow[0], { size: 23, weight: 800, fill: t.hi, spacing: -0.4 })}
    ${text(28, 114, s.titleNarrow[1], { size: 23, weight: 800, fill: t.hi, spacing: -0.4 })}
    ${text(28, 144, s.bodyNarrow[0], { size: 13, fill: t.muted })}
    ${text(28, 164, s.bodyNarrow[1], { size: 13, fill: t.muted })}
    ${starRow(28, 186, 5, 7, 6, t.star, 3)}
    ${sparkles([[330, 40, 6, 0], [378, 74, 4, 0.9], [352, 108, 5, 1.7]], t.star)}
`;
  } else {
    b += `    ${kicker(40, 28)}
    ${text(40, 86, s.title, { size: 28, weight: 800, fill: t.hi, spacing: -0.5 })}
    ${text(40, 111, s.body, { size: 14, fill: t.muted })}
    <rect x="968" y="44" width="192" height="44" rx="22" fill="${t.starBg}" stroke="${t.starLine}" stroke-width="1"/>
    ${starRow(984, 66, 1, 9, 0, t.star, 1.8)}
    ${text(1012, 71.5, s.cta, { size: 15, weight: 700, fill: t.star })}
    ${sparkles([[860, 34, 6, 0], [912, 96, 4, 0.7], [822, 84, 5, 1.4], [760, 40, 3.5, 2.1], [938, 50, 3, 1.1]], t.star)}
`;
  }
  return open(W, H, label, id, t, b);
}

// ---------------------------------------------------------------- footer

function footer(theme, narrow) {
  const t = THEMES[theme];
  const f = content.footer;
  const id = `footer-${narrow ? "m-" : ""}${theme}`;
  const W = narrow ? 420 : 1200;
  const H = narrow ? 138 : 104;
  const cx = W / 2;
  let b = `    <rect x="0" y="0" width="${W}" height="${H}" fill="url(#glow-${id})"/>\n`;
  // A soft wave that drifts sideways behind the text.
  const wave = (y, amp, dur, op) => {
    let d = `M ${-W} ${y}`;
    for (let x = -W; x < W * 2; x += W / 4) d += ` q ${W / 8} ${-amp} ${W / 4} 0 t ${W / 4} 0`;
    return `<path d="${d} V ${H} H ${-W} Z" fill="${t.accent}" opacity="${op}">` +
      `<animateTransform attributeName="transform" type="translate" values="0 0;${W / 2} 0;0 0" dur="${dur}s" repeatCount="indefinite"/></path>`;
  };
  b += `    ${wave(H - 26, 10, 14, 0.07)}${wave(H - 16, 7, 9, 0.09)}\n`;
  if (narrow) {
    b += `    ${text(cx, 44, f.line, { size: 20, weight: 800, fill: t.hi, anchor: "middle" })}
    ${text(cx, 70, f.subNarrow[0], { size: 12.5, fill: t.muted, anchor: "middle" })}
    ${text(cx, 88, f.subNarrow[1], { size: 12.5, fill: t.muted, anchor: "middle" })}
    ${sparkles([[44, 36, 5, 0], [376, 40, 5, 1.2]], t.star)}
`;
  } else {
    b += `    ${text(cx, 46, f.line, { size: 22, weight: 800, fill: t.hi, anchor: "middle" })}
    ${text(cx, 72, f.sub, { size: 13.5, fill: t.muted, anchor: "middle" })}
    ${sparkles([[380, 38, 6, 0], [820, 38, 6, 1.1], [330, 66, 3.5, 1.9], [870, 66, 3.5, 0.6]], t.star)}
`;
  }
  return open(W, H, f.line, id, t, b);
}

// ---------------------------------------------------------------- write

mkdirSync(ASSETS, { recursive: true });
const files = {};
for (const theme of ["dark", "light"]) {
  files[`header-${theme}.svg`] = headerWide(theme);
  files[`header-mobile-${theme}.svg`] = headerNarrow(theme);
  files[`star-banner-${theme}.svg`] = starBanner(theme, false);
  files[`star-banner-mobile-${theme}.svg`] = starBanner(theme, true);
  files[`footer-${theme}.svg`] = footer(theme, false);
  files[`footer-mobile-${theme}.svg`] = footer(theme, true);
}
for (const [name, svg] of Object.entries(files)) {
  if (/[\u00B7\u2022]/.test(svg)) throw new Error(`${name}: middle dots are not allowed in banner text`);
  writeFileSync(join(ASSETS, name), svg);
  console.log(`${name}  ${svg.length} bytes`);
}
