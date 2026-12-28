#!/usr/bin/env node
/*
 * Fixed: 28DEC2026
 * Purpose: 맨 위 배너, 별 배너, 맨 아래 배너를 PC, 태블릿, 휴대폰용으로 따로 그리고 총총 강아지가 그 안에서 움직이게 한다.
 * Expected Effect: The profile reads clearly at any width, no text shrinks below about 12 px, and the motion stays light on the CPU.
 */
// Draws the SVGs under assets/: the profile header, the open-source star banner, the
// footer and the load-test chart. Each one is laid out separately for wide, tablet and
// phone columns and comes in a dark and a light theme. The README picks the right file
// with <picture>.
//
//   node scripts/build-banners.mjs
//
// Endless motion runs in steps() instead of at the screen's full rate, so a banner
// repaints about 17 times a second and the page stays light.
//
// No dependencies. Edit the copy in the "content" block and run it again.
// Large type is drawn from scripts/lettering.json (see make-lettering.py).
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ASSETS = join(HERE, "..", "assets");
const FACES = JSON.parse(readFileSync(join(HERE, "lettering.json"), "utf8"));
const sprite = (name) => `data:image/png;base64,${readFileSync(join(ASSETS, "sprites", name)).toString("base64")}`;
const DOG = sprite("dog-run.png");
const DOG_ASLEEP = sprite("dog-sleep.png");

// The page background shows through, so these match GitHub's own dark and light themes.
const THEMES = {
  dark: { ink: "#E6EDF3", soft: "#9DA7B3", line: "#C9D1D9", tick: "#6E7681", accent: "#3FB9A8", bar: "#8B949E", page: "#0D1117" },
  light: { ink: "#1F2328", soft: "#57606A", line: "#1F2328", tick: "#8C959F", accent: "#0F766E", bar: "#6E7781", page: "#FFFFFF" },
};
// The star banner and the footer are night scenes in the dark theme and morning ones in the light theme.
const SCENES = {
  dark: {
    sky: "#131B2B", glow: "#2B4A7A", title: "#F3F6FC", body: "#A9B4C2", star: "#F2C14E", gold: "#F2C14E",
    pill: "#2A2212", pillLine: "#5C4A1C", belt: "#8A6D22", burst: "#FFE066", icon: "#F2C14E", lit: "#4A3A15", litLine: "#F2C14E", hills: ["#182338", "#1F2D47"],
  },
  light: {
    sky: "#F1F5FC", glow: "#BFD3F5", title: "#0F172A", body: "#4B5768", star: "#DB8A12", gold: "#8A5800",
    pill: "#FFF4DC", pillLine: "#F0CB8A", belt: "#E2A93B", burst: "#F59E0B", icon: "#B45309", lit: "#FDE68A", litLine: "#D97706", hills: ["#E1EAF8", "#D2DFF3"],
  },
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
  star: {
    label: "Open source: free Windows apps, built in the open",
    kicker: "OPEN SOURCE",
    title: ["Free Windows apps,", "built in the open"],
    body: ["No account, no ads, no telemetry.", "A star helps others find them."],
    button: "Give it a star",
  },
  footer: {
    label: "Thanks for stopping by",
    title: "Thanks for stopping by",
    body: ["Stars, issues, and pull requests", "are always welcome."],
  },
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
    w: 846, h: 256, ground: 142, dog: 1, dogRight: 10,
    name: ["Jung Minkyu", 53], nameSize: 52, korean: { size: 18, gap: 11 },
    slogan: { size: 21.5, y: [95] },
    numbers: { size: 32, at: [[0, 190], [236, 190], [560, 190]], note: 15, step: 21, gap: 26 },
  },
  "-tablet": {
    w: 600, h: 232, ground: 122, dog: 0.84, dogRight: 6,
    name: ["Jung Minkyu", 46], nameSize: 46, korean: { size: 16.5, gap: 10 },
    slogan: { size: 18, y: [82] },
    numbers: { size: 28, at: [[0, 166], [170, 166], [424, 166]], note: 14.5, step: 20, gap: 25 },
  },
  "-mobile": {
    w: 330, h: 360, ground: 156, dog: 0.75, dogRight: 6,
    name: ["Jung Minkyu", 40], nameSize: 40, korean: { size: 14.5, gap: 8 },
    slogan: { size: 18.5, y: [82, 108, 134], split: true },
    numbers: { size: 28, at: [[0, 294], [0, 202], [172, 294]], note: 14, step: 20, gap: 24 },
  },
};
// The dog runs on the button, which turns like the belt of a treadmill. `dogAt` is how far
// its middle stands from the left end of the button.
const STAR = {
  "": {
    w: 846, h: 192, glow: [0.84, 0.55], pill: [32, 42], title: { size: 30, x: 32, y: [109] }, body: { size: 14.5, y: [138] },
    button: { x: 606, y: 131, w: 208, h: 40, size: 16 }, dog: 1, dogAt: 74, lanes: [18, 180],
  },
  "-tablet": {
    w: 600, h: 196, glow: [0.82, 0.55], pill: [26, 28], title: { size: 26, x: 26, y: [90, 120] }, body: { size: 14, y: [149, 169] },
    button: { x: 362, y: 134, w: 210, h: 40, size: 16 }, dog: 1, dogAt: 74, lanes: [16, 185],
  },
  "-mobile": {
    w: 330, h: 330, glow: [0.5, 0.8], pill: [20, 24], title: { size: 25, x: 20, y: [85, 113] }, body: { size: 14.5, y: [141, 162] },
    button: { x: 20, y: 270, w: 290, h: 40, size: 16 }, dog: 0.75, dogAt: 88, lanes: [13, 204],
  },
};
const FOOTER = {
  "": { w: 846, h: 104, title: { size: 21, y: 44 }, body: { size: 14, y: [68] }, dog: 0.75, dogX: 694, hills: [82, 88], stars: [[96, 30, 4], [172, 58, 3], [252, 26, 3], [612, 30, 3.5], [666, 56, 3]] },
  "-tablet": { w: 600, h: 104, title: { size: 20, y: 42 }, body: { size: 14, y: [66] }, dog: 0.68, dogX: 494, hills: [83, 89], stars: [[40, 30, 4], [92, 56, 3], [476, 26, 3]] },
  "-mobile": { w: 330, h: 172, title: { size: 19, y: 40 }, body: { size: 14, y: [64, 84] }, dog: 0.68, dogX: 122, hills: [146, 153], stars: [[30, 32, 4], [300, 36, 3.5], [58, 116, 3], [270, 112, 3]] },
};
// GitHub drops the width conditions for people who pin the dark theme, so on their
// phones the wide file shows up at a third of its size. Below 420 px each banner swaps
// itself for one of these: same canvas, larger type, fewer words.
const PINNED = {
  header: {
    w: 846, h: 256, ground: 238, dog: 1.1, dogRight: 6, name: ["Jung Minkyu", 74], nameSize: 94, korean: null,
    slogan: { size: 48, y: [150, 206], promiseSize: 39 }, numbers: null,
  },
  star: {
    w: 846, h: 192, glow: [0.84, 0.55], pill: null, title: { size: 46, x: 30, y: [88, 142] }, body: null,
    button: { x: 508, y: 110, w: 312, h: 62, size: 34 }, dog: 0.78, dogAt: 104, lanes: [16, 184],
  },
  footer: { w: 846, h: 104, title: { size: 44, y: 62 }, body: null, dog: 0.8, dogX: 716, hills: [84, 90], stars: [[60, 34, 8], [134, 62, 6]] },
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
.belt { animation: belt .72s steps(12) infinite; }
@keyframes run { to { transform: translateX(-512px); } }
@keyframes belt { to { stroke-dashoffset: 28; } }
@media (prefers-reduced-motion: reduce) { .dog, .belt { animation: none; } }
`;

// The sprite is 128 px square. Its paws touch the ground at 120 and its nose ends at 116.
const dog = (x, ground, k, image = `<image class="dog" href="${DOG}" width="512" height="128" style="image-rendering: pixelated"/>`) =>
  `<svg x="${n(x)}" y="${n(ground - 120 * k)}" width="${n(128 * k)}" height="${n(128 * k)}" viewBox="0 0 128 128">${image}</svg>`;

/*
 * Fixed: 28DEC2026
 * Purpose: 이름을 절반 아래로 줄이고, 넓은 화면에서는 소개 두 문장을 한 줄에 놓는다. 휴대폰에서는 숫자를 두 줄로 모은다.
 * Expected Effect: The name no longer dominates the page and the header takes about a third less height.
 */
function layout(t, L) {
  const out = [];
  // J carries a little space on its left, pull it back to the margin.
  const left = -L.nameSize * 0.02;
  const name = type("display", L.name[0], left, L.name[1], L.nameSize, t.ink, -22);
  out.push(name.svg);
  if (L.korean) out.push(type("korean", content.korean, left + name.width + L.korean.gap, L.name[1], L.korean.size, t.soft).svg);

  const { size, y, split, promiseSize = size } = L.slogan;
  const role = type("text", content.role, 0, y[0], size, t.ink, -6);
  out.push(role.svg);
  if (y.length === 1) out.push(type("text", content.promise, role.width + size * 0.3, y[0], size, t.soft, -6).svg);
  else (split ? content.promiseNarrow : [content.promise]).forEach((s, i) => out.push(type("text", s, 0, y[i + 1], promiseSize, t.soft, -6).svg));

  out.push(dog(L.w - L.dogRight - 116 * L.dog, L.ground, L.dog));
  out.push(`<path d="M0 ${L.ground + 1}H${L.w}" stroke="${t.line}" stroke-width="2"/>`);
  out.push(`<path class="belt" d="M0 ${L.ground + 6}H${L.w}" stroke="${t.tick}" stroke-width="4" stroke-dasharray="1 27"/>`);

  const N = L.numbers;
  if (N) content.numbers.forEach((item, i) => {
    const [nx, ny] = N.at[i];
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

// Draws one banner. The wide dark file also carries the version for pinned dark phones.
function banner(theme, L, label, css, draw, wide, pinned) {
  const main = draw(L, "m");
  if (theme !== "dark" || L !== wide) return svg(L.w, L.h, label, css, main);
  const swap = "\n.pinned { display: none; }\n@media (max-width: 420px) { .main { display: none; } .pinned { display: inline; } }\n";
  return svg(L.w, L.h, label, css + swap, ['<g class="main">', ...main, '</g>', '<g class="pinned">', ...draw(pinned, "p"), "</g>"]);
}

const header = (theme, L) => banner(theme, L, content.label, RUN, (l) => layout(THEMES[theme], l), HEADER[""], PINNED.header);

// ---------------------------------------------------------------- star banner

function star(cx, cy, r) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const q = i % 2 ? r * 0.42 : r;
    return `${n(cx + q * Math.cos(a))} ${n(cy + q * Math.sin(a))}`;
  });
  return `M${points.join("L")}Z`;
}

// One round of the scene, in running frames of 0.18 s: the dog runs, jumps with its legs
// stretched (frame 3), reaches a star at HIT seconds and runs on. The button lights up at HIT.
const FRAMES = [0, 1, 2, 3, 0, 1, 2, 3, 3, 3, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3];
const ROUND = FRAMES.length * 0.18;
const HIT = 9 * 0.18;
const at = (s) => `${n((s / ROUND) * 100)}%`;
const STAR_CSS = (w) => `
.frames { animation: frames ${n(ROUND)}s step-end infinite; }
.jump { animation: jump ${n(ROUND)}s infinite; }
.prize { animation: prize ${n(ROUND)}s linear infinite; }
.spark { animation: spark ${n(ROUND)}s ease-out infinite; }
.gift { animation: gift ${n(ROUND)}s ease-out infinite; }
.lit { animation: lit ${n(ROUND)}s ease-out infinite; }
.turn { animation: turn .72s steps(12) infinite; }
.near { animation: sky 20.16s steps(336) infinite; }
.far { animation: sky 38.4s steps(320) infinite; }
.blink { animation: blink 2.88s steps(8) infinite; }
.prize, .spark, .gift { transform-box: fill-box; transform-origin: center; }
@keyframes frames { ${FRAMES.map((f, i) => (i && f === FRAMES[i - 1] ? "" : `${at(i * 0.18)} { transform: translateX(${-128 * f}px); } `)).join("")}}
@keyframes jump { 0%, ${at(HIT - 0.36)} { transform: none; animation-timing-function: ease-out; } ${at(HIT)} { transform: translateY(-14px); animation-timing-function: ease-in; } ${at(HIT + 0.36)}, 100% { transform: none; } }
@keyframes prize { 0% { transform: translateX(120px); opacity: 0; } ${at(0.25)} { opacity: 1; } ${at(HIT)} { transform: none; opacity: 1; } ${at(HIT + 0.14)} { transform: scale(1.7); opacity: 1; } ${at(HIT + 0.4)}, 100% { transform: scale(2); opacity: 0; } }
@keyframes spark { 0%, ${at(HIT - 0.02)} { transform: scale(.3); opacity: 0; } ${at(HIT)} { transform: scale(.4); opacity: 1; } ${at(HIT + 0.3)} { transform: scale(1.35); opacity: 1; } ${at(HIT + 0.6)}, 100% { transform: scale(1.6); opacity: 0; } }
@keyframes gift { 0%, ${at(HIT + 0.05)} { transform: none; } ${at(HIT + 0.25)} { transform: scale(1.3) rotate(36deg); } ${at(HIT + 0.7)}, 100% { transform: rotate(72deg); } }
@keyframes lit { 0%, ${at(HIT)} { opacity: 0; } ${at(HIT + 0.18)} { opacity: 1; } ${at(HIT + 1.1)}, 100% { opacity: 0; } }
@keyframes turn { to { stroke-dashoffset: 24; } }
@keyframes sky { to { transform: translateX(-${w}px); } }
@keyframes blink { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .frames, .jump, .prize, .spark, .gift, .lit, .turn, .near, .far, .blink { animation: none; } .spark, .lit { opacity: 0; } }
`;

// A rounded band with a soft light in it. No outline, the fill alone gives it its shape.
function scene(t, L, id, inside) {
  const [gx, gy] = L.glow ?? [0.5, 0.2];
  return [
    `<defs><clipPath id="c${id}"><rect width="${L.w}" height="${L.h}" rx="16"/></clipPath><radialGradient id="g${id}" cx="${gx}" cy="${gy}" r="0.7"><stop offset="0" stop-color="${t.glow}" stop-opacity="0.55"/><stop offset="1" stop-color="${t.glow}" stop-opacity="0"/></radialGradient></defs>`,
    `<g clip-path="url(#c${id})"><rect width="${L.w}" height="${L.h}" fill="${t.sky}"/><rect width="${L.w}" height="${L.h}" fill="url(#g${id})"/>`,
    ...inside,
    "</g>",
  ];
}

// Stars drift past in the strips above and below the words, never behind them.
function drift(t, L, cls, y, r, gap, offset) {
  const count = Math.ceil(L.w / gap);
  const step = L.w / count;
  const one = Array.from({ length: count * 2 }, (_, i) =>
    `<path class="blink" style="animation-delay:-${n(((i % count) * 0.9) % 2.88)}s" d="${star(offset + i * step, y + (i % count % 2 ? 3 : -2), r)}"/>`);
  return `<g class="${cls}" fill="${t.star}">${one.join("")}</g>`;
}

function starBanner(theme, L, id) {
  const t = SCENES[theme];
  const c = content.star;
  const out = [drift(t, L, "far", L.lanes[0], 2.8, 150, 40), drift(t, L, "near", L.lanes[1], 4, 260, 90)];
  if (L.pill) {
    const [x, y] = L.pill;
    const words = type("text", c.kicker, x + 31, y + 18.2, 12.5, t.gold, 40);
    out.push(`<rect x="${x}" y="${y}" width="${n(words.width + 46)}" height="27" rx="13.5" fill="${t.pill}" stroke="${t.pillLine}"/>`);
    out.push(`<path class="blink" d="${star(x + 18, y + 13.8, 6.6)}" fill="${t.star}"/>`, words.svg);
  }
  const lines = (list, y) => (y.length === 1 ? [list.join(" ")] : list);
  lines(c.title, L.title.y).forEach((s, i) => out.push(type("display", s, L.title.x - L.title.size * 0.03, L.title.y[i], L.title.size, t.title, -14).svg));
  if (L.body) lines(c.body, L.body.y).forEach((s, i) => out.push(note(s, L.title.x, L.body.y[i], L.body.size, t.body)));

  const { x, y, w, h, size } = L.button;
  const words = type("text", c.button, 0, 0, size, t.gold);
  const icon = size * 0.6;
  const start = x + (w - words.width - icon * 2.7) / 2;
  const round = `M${x + h / 2} ${y}H${x + w - h / 2}A${h / 2} ${h / 2} 0 0 1 ${x + w - h / 2} ${y + h}H${x + h / 2}A${h / 2} ${h / 2} 0 0 1 ${x + h / 2} ${y}Z`;
  const links = Math.round((2 * (w - h) + Math.PI * h) / 24);
  out.push(`<path class="lit" d="${round}" fill="none" stroke="${t.litLine}" stroke-width="12" stroke-opacity="0.3"/>`);
  out.push(`<path d="${round}" fill="${t.pill}" stroke="${t.belt}" stroke-width="2"/>`);
  out.push(`<path class="lit" d="${round}" fill="${t.lit}" stroke="${t.litLine}" stroke-width="2"/>`);
  out.push(`<path class="turn" d="${round}" fill="none" stroke="${t.star}" stroke-width="2" stroke-dasharray="6 18" pathLength="${links * 24}"/>`);
  out.push(`<path class="gift" d="${star(start + icon, y + h / 2 + icon * 0.05, icon)}" fill="${t.icon}"/>`);
  out.push(type("text", c.button, start + icon * 2.7, y + h / 2 + size * 0.35, size, t.gold).svg);

  // The star waits just ahead of the nose, at the height the head reaches in a jump.
  const k = L.dog;
  const dx = x + L.dogAt - 64 * k;
  const px = dx + 126 * k;
  const py = y - 1 - 82 * k;
  out.push(`<path class="spark" d="${[0, 1, 2, 3, 4, 5].map((i) => star(px + 21 * k * Math.cos((i * Math.PI) / 3), py + 21 * k * Math.sin((i * Math.PI) / 3), 3)).join("")}" fill="${t.burst}"/>`);
  out.push(`<path class="prize" d="${star(px, py, 10 * Math.max(k, 0.85))}" fill="${t.burst}"/>`);
  out.push(`<g class="jump">${dog(dx, y - 1, k, `<image class="frames" href="${DOG}" width="512" height="128" style="image-rendering: pixelated"/>`)}</g>`);
  return scene(t, L, id, out);
}

// ---------------------------------------------------------------- footer

const FOOTER_CSS = `
.blink { animation: blink 4.8s steps(10) infinite; }
.breath { transform-box: fill-box; transform-origin: bottom; animation: breath 3.6s steps(3) infinite; }
.snore { animation: snore 3.6s steps(10) infinite; }
@keyframes blink { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
@keyframes breath { 50% { transform: scaleY(1.035); } }
@keyframes snore { 0% { transform: translate(-3px, 5px); opacity: 0; } 30% { opacity: .9; } 100% { transform: translate(5px, -9px); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .blink, .breath, .snore { animation: none; } }
`;

function footer(theme, L, id) {
  const t = SCENES[theme];
  const c = content.footer;
  const center = (face, s, y, size, fill) => type(face, s, (L.w - type(face, s, 0, 0, size, fill, -8).width) / 2, y, size, fill, -8).svg;
  const hill = (y, lift, shiftX, fill) => {
    const s = L.w / 3;
    return `<path d="M${n(-shiftX)} ${y}q${n(s / 2)} ${-lift} ${n(s)} 0t${n(s)} 0t${n(s)} 0t${n(s)} 0V${L.h}H${n(-shiftX)}Z" fill="${fill}"/>`;
  };
  const k = L.dog;
  const ground = L.hills[1] + 2;
  const out = L.stars.map(([x, y, r], i) => `<path class="blink" style="animation-delay:-${n(i * 1.3)}s" d="${star(x, y, r)}" fill="${t.star}"/>`);
  out.push(hill(L.hills[0], 16, L.w * 0.12, t.hills[0]));
  out.push(`<g class="breath">${dog(L.dogX, ground, k, `<image href="${DOG_ASLEEP}" width="128" height="128" style="image-rendering: pixelated"/>`)}</g>`);
  out.push(hill(L.hills[1], 8, L.w * 0.3, t.hills[1]));
  [[104, 52, 11], [113, 41, 14]].forEach(([x, y, size], i) =>
    out.push(`<g class="snore" style="animation-delay:${i * 0.7}s">${type("text", "z", L.dogX + x * k, ground - (120 - y) * k, size, t.body).svg}</g>`));
  out.push(center("display", c.title, L.title.y, L.title.size, t.title));
  if (L.body) (L.body.y.length === 1 ? [c.body.join(" ")] : c.body).forEach((s, i) =>
    out.push(note(s, L.w / 2, L.body.y[i], L.body.size, t.body, ' text-anchor="middle"')));
  return scene(t, L, id, out);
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
  for (const [size, L] of Object.entries(STAR)) files[`star-banner${size}-${theme}.svg`] = banner(theme, L, content.star.label, STAR_CSS(L.w), (l, id) => starBanner(theme, l, id), STAR[""], PINNED.star);
  for (const [size, L] of Object.entries(FOOTER)) files[`footer${size}-${theme}.svg`] = banner(theme, L, content.footer.label, FOOTER_CSS, (l, id) => footer(theme, l, id), FOOTER[""], PINNED.footer);
  for (const [size, L] of Object.entries(CHART)) files[`srs-chart${size}-${theme}.svg`] = chart(theme, L);
  for (const [name, body] of Object.entries(files)) {
    writeFileSync(join(ASSETS, name), body);
    console.log(`${name}  ${Math.round(body.length / 1024)} KB`);
  }
}
