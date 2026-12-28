#!/usr/bin/env node
/*
 * Fixed: 28DEC2026
 * Purpose: 카드 모양 배너를 없애고 글자와 선 하나로 된 배너를 PC, 태블릿, 휴대폰용으로 따로 그린다.
 * Expected Effect: The profile reads clearly at any width, and no text shrinks below about 12 px.
 */
// Draws the SVGs under assets/: the profile header and the load-test chart.
// Each one is laid out separately for wide, tablet and phone columns and comes in
// a dark and a light theme. The README picks the right file with <picture>.
//
//   node scripts/build-banners.mjs
//
// No dependencies. Edit the copy in the "content" block and run it again.
// Large type is drawn from scripts/lettering.json (see make-lettering.py).
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ASSETS = join(HERE, "..", "assets");
const FACES = JSON.parse(readFileSync(join(HERE, "lettering.json"), "utf8"));
const DOG = readFileSync(join(ASSETS, "sprites", "dog-run.png")).toString("base64");

// The page background shows through, so these match GitHub's own dark and light themes.
const THEMES = {
  dark: { ink: "#E6EDF3", soft: "#9DA7B3", line: "#C9D1D9", tick: "#6E7681", accent: "#3FB9A8", bar: "#8B949E", page: "#0D1117" },
  light: { ink: "#1F2328", soft: "#57606A", line: "#1F2328", tick: "#8C959F", accent: "#0F766E", bar: "#6E7781", page: "#FFFFFF" },
};
const SYSTEM = `-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif`;

// ---------------------------------------------------------------- content

const content = {
  label: "Jung Minkyu, AI-native developer",
  korean: "정민규",
  role: "AI-native developer.",
  promise: "I ship, measure, and keep it running.",
  promiseNarrow: ["I ship, measure,", "and keep it running."],
  // `was` is the value before the fix, drawn smaller and quieter.
  numbers: [
    { value: "281", notes: ["Browser FPS sign-ups", "Warhop"] },
    { was: "537 →", value: "28.7 ms", accent: true, notes: ["Worst tick, 100 players", "Server Room Simulator"] },
    { value: "2 apps", notes: ["Free and open source", "PawMill, Decorate Folder"] },
  ],
  chart: {
    label: "Worst tick with 100 players: 537 ms before, 28.7 ms after moving sends off the tick thread",
    before: { name: "Before", ms: 537, value: "537 ms" },
    after: { name: "After", ms: 28.7, value: "28.7 ms" },
    budget: { ms: 100, name: "100 ms budget" },
  },
};

// ---------------------------------------------------------------- layouts

// `w` is the width the README column really has, so sizes below are close to real pixels.
const HEADER = {
  "": {
    w: 846, h: 372, ground: 240, dog: 1, dogRight: 10,
    name: [["Jung Minkyu", 90]], nameSize: 118, korean: { size: 29, gap: 18 },
    slogan: { size: 28, y: 166, step: 39, split: false },
    numbers: { size: 38, x: [0, 256, 622], y: [296], note: 15.5, step: 22, gap: 30 },
  },
  "-tablet": {
    w: 600, h: 316, ground: 196, dog: 0.84, dogRight: 6,
    name: [["Jung Minkyu", 70]], nameSize: 91, korean: { size: 23, gap: 13 },
    slogan: { size: 22.5, y: 131, step: 32, split: false },
    numbers: { size: 30, x: [0, 170, 424], y: [244], note: 14.5, step: 20, gap: 26 },
  },
  "-mobile": {
    w: 330, h: 588, ground: 288, dog: 0.75, dogRight: 6,
    name: [["Jung", 63], ["Minkyu", 151]], nameSize: 84, korean: { size: 19.5, gap: 8 },
    slogan: { size: 20.5, y: 204, step: 29, split: true },
    numbers: { size: 32, x: [0], y: [340, 430, 520], note: 15, step: 21, gap: 26 },
  },
};
// GitHub drops the width conditions for people who pin the dark theme, so on their
// phones the wide file shows up at a third of its size. Below 420 px it swaps itself
// for this version: same canvas, larger type, no numbers.
const PINNED = {
  w: 846, h: 372, ground: 262, dog: 1.15, dogRight: 6,
  name: [["Jung Minkyu", 112]], nameSize: 148, korean: null,
  slogan: { size: 60, y: 226, step: 112, split: false, promiseSize: 47 },
  numbers: null,
};
const CHART = {
  "": { w: 846, h: 122, name: 74, bar: 34, row: 56, value: 24, note: 14.5 },
  "-mobile": { w: 330, h: 162, name: 0, bar: 30, row: 76, value: 21, note: 14.5 },
};

// ---------------------------------------------------------------- helpers

const n = (v) => String(Number(v.toFixed(2)));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Moves an absolute path sideways. Font outlines only use M, L, H, V, Q, C and Z.
function shift(path, dx) {
  return path.replace(/([MLHVQCZ])([^MLHVQCZ]*)/g, (_, cmd, args) => {
    const nums = args.match(/-?[\d.]+/g) ?? [];
    return cmd + nums.map((v, i) => (cmd === "H" || (cmd !== "V" && i % 2 === 0) ? n(Number(v) + dx) : v)).join(" ");
  });
}

// Sets one line of large type. Returns the markup and the width it takes up.
function type(face, s, x, y, size, fill, tracking = 0) {
  const { glyphs, kern } = FACES[face];
  let pen = 0, d = "", prev = "";
  for (const ch of s) {
    if (!glyphs[ch]) throw new Error(`no outline for "${ch}" in ${face}, add it in make-lettering.py`);
    if (prev) pen += (kern[prev + ch] ?? 0) + tracking;
    d += shift(glyphs[ch][1], pen);
    pen += glyphs[ch][0];
    prev = ch;
  }
  const k = size / 1000;
  return { width: pen * k, svg: `<path transform="translate(${n(x)} ${n(y)}) scale(${Number(k.toFixed(4))})" fill="${fill}" d="${d}"/>` };
}

const note = (s, x, y, size, fill, extra = "") => `<text x="${n(x)}" y="${n(y)}" font-size="${size}" fill="${fill}"${extra}>${esc(s)}</text>`;

function svg(w, h, label, css, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">
<style>text { font-family: ${SYSTEM}; }${css}</style>
${body.join("\n")}
</svg>
`;
}

// ---------------------------------------------------------------- header

// PawMill's dog runs on the line as if it were a treadmill: four frames, one tick
// of the belt per stride. It stands still for people who turn animations off.
const RUN = `
.dog { animation: run .72s steps(4) infinite; }
.belt { animation: belt .72s linear infinite; }
@keyframes run { to { transform: translateX(-512px); } }
@keyframes belt { to { stroke-dashoffset: 28; } }
@media (prefers-reduced-motion: reduce) { .dog, .belt { animation: none; } }
`;

function layout(t, L) {
  const out = [];
  let end = 0;
  for (const [s, y] of L.name) {
    // J and M carry a little space on their left, pull them back to the margin.
    const line = type("display", s, -L.nameSize * 0.02, y, L.nameSize, t.ink, -22);
    out.push(line.svg);
    end = line.width - L.nameSize * 0.02;
  }
  if (L.korean) out.push(type("korean", content.korean, end + L.korean.gap, L.name.at(-1)[1], L.korean.size, t.soft).svg);

  const { size, y, step, split } = L.slogan;
  [content.role, ...(split ? content.promiseNarrow : [content.promise])].forEach((s, i) => {
    out.push(type("text", s, 0, y + i * step, (i && L.slogan.promiseSize) || size, i ? t.soft : t.ink, -6).svg);
  });

  // The sprite is 128 px square. Its paws touch the ground at 120 and its nose ends at 116.
  const box = 128 * L.dog;
  const x = L.w - L.dogRight - 116 * L.dog;
  out.push(`<svg x="${n(x)}" y="${n(L.ground - 120 * L.dog)}" width="${n(box)}" height="${n(box)}" viewBox="0 0 128 128"><image class="dog" href="data:image/png;base64,${DOG}" width="512" height="128" style="image-rendering: pixelated"/></svg>`);
  out.push(`<path d="M0 ${L.ground + 1}H${L.w}" stroke="${t.line}" stroke-width="2"/>`);
  out.push(`<path class="belt" d="M0 ${L.ground + 6}H${L.w}" stroke="${t.tick}" stroke-width="4" stroke-dasharray="1 27"/>`);

  const N = L.numbers;
  if (N) content.numbers.forEach((item, i) => {
    const nx = N.x[i % N.x.length];
    const ny = N.y[Math.floor(i / N.x.length)];
    let at = nx;
    if (item.was) {
      const was = type("text", item.was, at, ny, N.size * 0.8, t.soft, -4);
      out.push(was.svg);
      at += was.width + N.size * 0.24;
    }
    out.push(type("display", item.value, at, ny, N.size, item.accent ? t.accent : t.ink, -10).svg);
    item.notes.forEach((s, k) => out.push(note(s, nx, ny + N.gap + k * N.step, N.note, t.soft)));
  });
  return out;
}

function header(theme, L) {
  const t = THEMES[theme];
  const main = layout(t, L);
  if (theme !== "dark" || L !== HEADER[""]) return svg(L.w, L.h, content.label, RUN, main);
  const swap = "\n.pinned { display: none; }\n@media (max-width: 420px) { .main { display: none; } .pinned { display: inline; } }\n";
  return svg(L.w, L.h, content.label, RUN + swap, ['<g class="main">', ...main, '</g>', '<g class="pinned">', ...layout(t, PINNED), "</g>"]);
}

// ---------------------------------------------------------------- load-test chart

function chart(theme, L) {
  const t = THEMES[theme];
  const c = content.chart;
  const out = [];
  const room = L.w - L.name - (L.name ? 110 : 0);
  const px = (ms) => (room * ms) / c.before.ms;
  const top = L.name ? 0 : 24;
  [[c.before, t.bar], [c.after, t.accent]].forEach(([row, fill], i) => {
    const y = top + i * L.row;
    const mid = y + L.bar / 2 + L.value * 0.35;
    if (L.name) out.push(note(row.name, 0, y + L.bar / 2 + 5, L.note, t.soft));
    else out.push(note(row.name, 0, y - 9, L.note, t.soft));
    out.push(`<rect x="${L.name}" y="${y}" width="${n(px(row.ms))}" height="${L.bar}" fill="${fill}"/>`);
    const inside = !L.name && i === 0;
    const w = type("display", row.value, 0, 0, L.value, t.ink, -8).width;
    const beside = L.name + px(row.ms) + 12;
    out.push(type("display", row.value, inside ? L.w - w - 10 : beside, mid, L.value, inside ? t.page : i ? t.accent : t.ink, -8).svg);
  });
  const bx = L.name + px(c.budget.ms);
  const bottom = top + L.row + L.bar;
  out.push(`<path d="M${n(bx)} ${bottom + 6}v18" stroke="${t.soft}" stroke-width="2"/>`);
  out.push(note(c.budget.name, bx + 9, bottom + 21, L.note, t.soft));
  return svg(L.w, L.h, c.label, "", out);
}

// ---------------------------------------------------------------- write

for (const theme of Object.keys(THEMES)) {
  const files = {};
  for (const [size, L] of Object.entries(HEADER)) files[`header${size}-${theme}.svg`] = header(theme, L);
  for (const [size, L] of Object.entries(CHART)) files[`srs-chart${size}-${theme}.svg`] = chart(theme, L);
  for (const [name, body] of Object.entries(files)) {
    writeFileSync(join(ASSETS, name), body);
    console.log(`${name}  ${Math.round(body.length / 1024)} KB`);
  }
}
