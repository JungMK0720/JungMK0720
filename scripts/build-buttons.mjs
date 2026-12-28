#!/usr/bin/env node
/*
 * Date: 28DEC2026
 * Author: Jung Minkyu
 * Purpose: 프로젝트마다 놓는 별 버튼과 다운로드 버튼을 실제 숫자로 그린다. 매일 밤 다시 그려 output 브랜치에 올린다.
 */
// Draws the buttons under each project title in the profile README: a gold star button,
// a teal download button that carries the real download count, and quieter ones for demos
// and source code. Each comes in a dark and a light theme.
//
//   node scripts/build-buttons.mjs [out dir]
//
// Needs the gh CLI with a token (GH_TOKEN in Actions). Also writes buttons.json with the
// numbers it used. If GitHub can't be reached, the numbers from the last run are reused.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { esc, n, star, type } from "./draw.mjs";

const OUT = process.argv[2] ?? "dist";
const LAST_RUN = "https://raw.githubusercontent.com/JungMK0720/JungMK0720/output/buttons.json";

// `files` picks what a person downloads. Updater packages and checksums don't count.
const APPS = [
  { id: "pawmill", name: "PawMill", repo: "JungMK0720/PawMill", star: true, files: /^pawmill\.exe$/ },
  { id: "decorate-folder", name: "Decorate Folder", repo: "JungMK0720/decorate-folder", star: true, files: /-setup\.exe$/ },
  { id: "catch-meow", name: "Catch and Meow", repo: "desktop-joy-fishing/releases", files: /(Setup\.(exe|pkg)|Portable\.zip)$/ },
];
const LINKS = [
  { id: "play", icon: "play", text: "Play in browser", look: "demo" },
  { id: "demo", icon: "play", text: "Live demo", look: "demo" },
  { id: "code", text: "Core code →", look: "code" },
  { id: "frontend", text: "Frontend repo →", look: "code" },
];

// The gold matches the star banner, the teal matches the badges.
const LOOKS = {
  dark: {
    star: { fill: "#2A2212", line: "#8A6D22", icon: "#F2C14E", ink: "#F2C14E", chip: "#F2C14E", count: "#2A2212" },
    download: { fill: "#0F766E", line: "#0F766E", icon: "#FFFFFF", ink: "#FFFFFF", chip: "#FFFFFF", count: "#0B5E57" },
    demo: { fill: "#112625", line: "#2A6F67", icon: "#3FB9A8", ink: "#3FB9A8" },
    code: { fill: "#161B22", line: "#30363D", ink: "#C9D1D9" },
  },
  light: {
    star: { fill: "#FFF4DC", line: "#E2A93B", icon: "#B45309", ink: "#8A5800", chip: "#B45309", count: "#FFFFFF" },
    download: { fill: "#0F766E", line: "#0F766E", icon: "#FFFFFF", ink: "#FFFFFF", chip: "#FFFFFF", count: "#0B5E57" },
    demo: { fill: "#E6F5F3", line: "#7BC2B8", icon: "#0F766E", ink: "#0F766E" },
    code: { fill: "#F6F8FA", line: "#D0D7DE", ink: "#24292F" },
  },
};
// `chip` is the bright capsule that holds a count. Phones get the smaller set, so the
// download and star buttons still fit side by side on a 360 px screen.
const SIZES = {
  "": {
    main: { h: 44, side: 17, icon: 17, gap: 9, text: 16, line: 2, chip: 32, count: 21, pad: 11 },
    link: { h: 34, side: 14, icon: 12, gap: 7, text: 13.5, line: 1 },
  },
  "-mobile": {
    main: { h: 40, side: 12, icon: 14, gap: 6, text: 13, line: 1.5, chip: 28, count: 17, pad: 8 },
  },
};

// ---------------------------------------------------------------- numbers

const gh = (path) => JSON.parse(execFileSync("gh", ["api", path], { encoding: "utf8", maxBuffer: 1 << 26 }));

function count(app) {
  const downloads = gh(`repos/${app.repo}/releases?per_page=100`)
    .filter((r) => !r.draft)
    .flatMap((r) => r.assets)
    .filter((a) => app.files.test(a.name))
    .reduce((sum, a) => sum + a.download_count, 0);
  return { stars: gh(`repos/${app.repo}`).stargazers_count, downloads };
}

async function numbers() {
  try {
    return Object.fromEntries(APPS.map((app) => [app.id, count(app)]));
  } catch (e) {
    console.warn("GitHub counts failed, using the last run:", e.message);
    const r = await fetch(LAST_RUN, { signal: AbortSignal.timeout(15000) });
    if (!r.ok) throw new Error(`no numbers from the last run either (${r.status})`);
    return r.json();
  }
}

// ---------------------------------------------------------------- drawing

// Icons fill a square of side `s` whose top left corner is (x, y).
const stroke = (d, ink, w) => `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${n(w)}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ICONS = {
  star: (x, y, s, ink) => `<path d="${star(x + s / 2, y + s * 0.54, s * 0.6)}" fill="${ink}"/>`,
  play: (x, y, s, ink) => `<path d="M${n(x + s * 0.2)} ${n(y + s * 0.1)}v${n(s * 0.8)}l${n(s * 0.68)} ${n(-s * 0.4)}Z" fill="${ink}" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>`,
  down: (x, y, s, ink) => stroke(`M${n(x + s / 2)} ${n(y)}v${n(s * 0.62)}M${n(x + s * 0.2)} ${n(y + s * 0.36)}l${n(s * 0.3)} ${n(s * 0.3)}l${n(s * 0.3)} ${n(-s * 0.3)}M${n(x + s * 0.06)} ${n(y + s * 0.96)}h${n(s * 0.88)}`, ink, s * 0.15),
  code: (x, y, s, ink) => stroke(`M${n(x + s * 0.3)} ${n(y + s * 0.2)}l${n(-s * 0.3)} ${n(s * 0.3)}l${n(s * 0.3)} ${n(s * 0.3)}M${n(x + s * 0.7)} ${n(y + s * 0.2)}l${n(s * 0.3)} ${n(s * 0.3)}l${n(-s * 0.3)} ${n(s * 0.3)}`, ink, s * 0.13),
};

// One rounded button: an icon if it has one, the words, and a count in its own capsule.
function button(look, S, { icon, text, count, label = text }) {
  const mid = S.h / 2;
  const out = [];
  let x = S.side;
  if (icon) {
    out.push(ICONS[icon](x, mid - S.icon / 2, S.icon, look.icon));
    x += S.icon + S.gap;
  }
  const words = type("text", text, x, mid + S.text * 0.355, S.text, look.ink);
  out.push(words.svg);
  x += words.width;
  if (count) {
    const size = type("display", count, 0, 0, S.count, look.count, -6).width;
    const w = Math.max(S.chip, size + 2 * S.pad);
    x += S.gap + 1;
    out.push(`<rect x="${n(x)}" y="${n(mid - S.chip / 2)}" width="${n(w)}" height="${S.chip}" rx="${S.chip / 2}" fill="${look.chip}"/>`);
    out.push(type("display", count, x + (w - size) / 2, mid + S.count * 0.355, S.count, look.count, -6).svg);
    x += w + (S.h - S.chip) / 2;
  } else x += S.side;
  const W = Math.ceil(x);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${S.h}" width="${W}" height="${S.h}" role="img" aria-label="${esc(label)}">
<rect x="${S.line / 2}" y="${S.line / 2}" width="${W - S.line}" height="${S.h - S.line}" rx="${(S.h - S.line) / 2}" fill="${look.fill}" stroke="${look.line}" stroke-width="${S.line}"/>
${out.join("\n")}
</svg>
`;
}

// 1284 becomes 1.2k, so a button never outgrows a phone.
const short = (v) => (v < 1000 ? String(v) : `${(Math.floor(v / 100) / 10).toFixed(1).replace(".0", "")}k`);

// ---------------------------------------------------------------- write

const totals = await numbers();
mkdirSync(OUT, { recursive: true });
for (const [theme, looks] of Object.entries(LOOKS)) for (const [size, S] of Object.entries(SIZES)) {
  const save = (name, body) => writeFileSync(join(OUT, `${name}${size}-${theme}.svg`), body);
  for (const app of APPS) {
    const { stars, downloads } = totals[app.id];
    save(`download-${app.id}`, button(looks.download, S.main, { icon: "down", text: "Download", count: short(downloads), label: `Download ${app.name}, ${downloads} download${downloads === 1 ? "" : "s"} so far` }));
    // The star count shows up by itself once somebody has given one.
    if (app.star) save(`star-${app.id}`, button(looks.star, S.main, { icon: "star", ...(stars ? { text: "Star", count: short(stars) } : { text: "Leave a star" }), label: `Star ${app.name} on GitHub` }));
  }
  if (!size) for (const link of LINKS) save(`button-${link.id}`, button(looks[link.look], S.link, link));
}
writeFileSync(join(OUT, "buttons.json"), JSON.stringify(totals, null, 2) + "\n");
console.log(`buttons → ${OUT}/  ` + APPS.map((a) => `${a.name}: ${totals[a.id].stars} stars, ${totals[a.id].downloads} downloads`).join(" | "));
