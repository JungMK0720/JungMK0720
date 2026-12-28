#!/usr/bin/env node
// Draws the activity cards for the profile README from both GitHub accounts
// (JungMK0720 and minkyu-k530) plus LeetCode and Baekjoon.
//
//   node scripts/build-cards.mjs [out dir]
//
// Needs the gh CLI with a token (GH_TOKEN in Actions). Writes calendar-*.svg,
// calendar-mobile-*.svg (the last few months, for phone-width screens),
// stats-*.svg, recent-*.svg, boj.json and boj-short.json (shields.io endpoints
// for the Baekjoon badge, wide and phone-width) and data.json. If LeetCode or solved.ac can't be reached, the numbers
// from the previous run (PREV_DATA=path/to/data.json) are reused.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const USERS = ["JungMK0720", "minkyu-k530"];
const LEETCODE_USER = "MKJung";
const BOJ_USER = "k5until30";
const PROFILE_REPO = "JungMK0720/JungMK0720";
const OUT = process.argv[2] ?? "dist";

const THEMES = {
  light: {
    ink: "#1F2328", text: "#1F2328", muted: "#57606A", faint: "#656D76",
    accent: "#0F766E", track: "#EAEEF2",
    scale: ["#EAEEF2", "#B9DFDA", "#74BDB3", "#2F9287", "#0F5F58"],
    split: ["#0F766E", "#8C959F"], levels: ["#74BDB3", "#2F9287", "#0F5F58"],
  },
  dark: {
    ink: "#E6EDF3", text: "#E6EDF3", muted: "#9DA7B3", faint: "#8B949E",
    accent: "#3FB9A8", track: "#1C2128",
    scale: ["#1C2128", "#12433E", "#1B6C64", "#2A9689", "#5CD3C3"],
    split: ["#3FB9A8", "#6E7681"], levels: ["#1B6C64", "#2A9689", "#5CD3C3"],
  },
};
const FONT = `-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif`;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// ---------------------------------------------------------------- fetch

function gql(query, vars) {
  const args = ["api", "graphql", "-f", `query=${query}`];
  for (const [k, v] of Object.entries(vars)) args.push("-f", `${k}=${v}`);
  const res = JSON.parse(execFileSync("gh", args, { encoding: "utf8", maxBuffer: 1 << 26 }));
  if (res.errors?.length) throw new Error("GraphQL: " + JSON.stringify(res.errors));
  return res.data;
}

const USER_QUERY = `query($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    login
    contributionsCollection(from: $from, to: $to) {
      restrictedContributionsCount
      contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
    }
    repositoriesContributedTo(first: 30, contributionTypes: [COMMIT], includeUserRepositories: true,
                              orderBy: { field: PUSHED_AT, direction: DESC }) {
      nodes { nameWithOwner pushedAt isFork isArchived isPrivate primaryLanguage { name color } }
    }
  }
}`;

async function leetcode(user) {
  try {
    const r = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "content-type": "application/json", referer: "https://leetcode.com", "user-agent": "Mozilla/5.0" },
      body: JSON.stringify({
        query: `query($u: String!) { matchedUser(username: $u) { submitStatsGlobal { acSubmissionNum { difficulty count } } } }`,
        variables: { u: user },
      }),
      signal: AbortSignal.timeout(15000),
    });
    const m = (await r.json()).data?.matchedUser;
    if (!m) return null;
    const by = Object.fromEntries(m.submitStatsGlobal.acSubmissionNum.map((x) => [x.difficulty, x.count]));
    return { solved: by.All, easy: by.Easy, medium: by.Medium, hard: by.Hard };
  } catch (e) {
    console.warn("LeetCode fetch failed:", e.message);
    return null;
  }
}

function previous(key) {
  const p = process.env.PREV_DATA;
  if (!p || !existsSync(p)) return null;
  try { return JSON.parse(readFileSync(p, "utf8"))[key] ?? null; } catch { return null; }
}

// solved.ac rating thresholds, lowest first. A rating below 30 is Unrated.
const BOJ_TIERS = [
  ["Bronze", "#AD5600", [30, 60, 90, 120, 150]],
  ["Silver", "#435F7A", [200, 300, 400, 500, 650]],
  ["Gold", "#EC9A00", [800, 950, 1100, 1250, 1400]],
  ["Platinum", "#27E2A4", [1600, 1750, 1900, 2000, 2100]],
  ["Diamond", "#00B4FC", [2200, 2300, 2400, 2500, 2600]],
  ["Ruby", "#FF0062", [2700, 2800, 2850, 2900, 2950]],
];

function bojTier(rating) {
  if (rating >= 3000) return { name: "Master", color: "#B491FF" };
  let tier = { name: "Unrated", color: "#2D2D2D" };
  for (const [name, color, steps] of BOJ_TIERS)
    steps.forEach((min, i) => { if (rating >= min) tier = { name: `${name} ${["V", "IV", "III", "II", "I"][i]}`, color }; });
  return tier;
}

// solved.ac sits behind a bot check that often turns away CI runners, so the
// public mazassumnida badge (which reads the same profile) is the fallback.
async function baekjoon(user) {
  const get = (url) => fetch(url, { headers: { "user-agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(15000) });
  try {
    const r = await get(`https://solved.ac/api/v3/user/show?handle=${user}`);
    if (r.ok && r.headers.get("content-type")?.includes("json")) {
      const u = await r.json();
      return { handle: user, rating: u.rating, solved: u.solvedCount, class: u.class };
    }
  } catch (e) {
    console.warn("solved.ac fetch failed:", e.message);
  }
  try {
    const svg = await (await get(`https://mazassumnida.wtf/api/v2/generate_badge?boj=${user}`)).text();
    const pick = (cls) => Number(svg.match(new RegExp(`class="${cls} value">([0-9]+)<`))?.[1]);
    const v = { handle: user, rating: pick("rate"), solved: pick("solved"), class: pick("class") };
    if (Number.isFinite(v.rating)) return v;
  } catch (e) {
    console.warn("mazassumnida fetch failed:", e.message);
  }
  return null;
}

// The Baekjoon mark (a slash and a pair of angle brackets), drawn in white.
const BOJ_LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="square"><path d="M6.2 3.5 4.4 20.5"/><path d="M13.4 6.5 8.4 12l5 5.5"/><path d="m16.4 6.5 5 5.5-5 5.5"/></svg>`;

// `short` is the phone-width version of the badge: a three-letter label and the tier alone.
function bojBadge(b, short = false) {
  const base = { schemaVersion: 1, label: short ? "BOJ" : "Baekjoon", labelColor: "1E293B", logoSvg: BOJ_LOGO, cacheSeconds: 21600 };
  if (!b) return { ...base, message: BOJ_USER, color: "002968" };
  const t = bojTier(b.rating);
  return { ...base, message: short ? t.name : `${t.name}, ${num(b.solved)} solved`, color: t.color.slice(1) };
}

// ---------------------------------------------------------------- text helpers

// SVG can't measure text, so widths are estimated per character class.
function units(ch) {
  if (ch === " ") return 0.28;
  if (/[.,:;'|!·]/.test(ch)) return 0.28;
  if (/[0-9]/.test(ch)) return 0.58;
  if (/[A-Z]/.test(ch)) return 0.66;
  if (/[a-z]/.test(ch)) return 0.54;
  return 0.6;
}
const widthOf = (s, size) => [...s].reduce((w, ch) => w + units(ch) * size, 0);
function clip(s, size, max) {
  if (widthOf(s, size) <= max) return s;
  let out = "", w = 0.6 * size;
  for (const ch of s) { const cw = units(ch) * size; if (w + cw > max) break; out += ch; w += cw; }
  return out.trimEnd() + "…";
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const num = (n) => Number(n).toLocaleString("en-US");
const T = (x, y, s, size, fill, extra = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${esc(s)}</text>`;

function ago(iso, now) {
  const d = Math.floor((now - new Date(iso)) / 864e5);
  if (d <= 0) return "today";
  if (d === 1) return "yesterday";
  if (d < 7) return `${d} days ago`;
  if (d < 14) return "last week";
  if (d < 30) return `${Math.floor(d / 7)} weeks ago`;
  if (d < 60) return "last month";
  if (d < 365) return `${Math.floor(d / 30)} months ago`;
  return `${Math.floor(d / 365)}y ago`;
}

/*
 * Fixed: 28DEC2026
 * Purpose: 테두리와 바탕을 없애고 그림 왼쪽 끝을 README 글의 왼쪽 끝에 맞춘다. 움직임을 줄인 환경에서는 멈춘 그림을 보여 준다.
 * Expected Effect: The charts sit on the page like text instead of looking like cards, their labels get larger, and they stay still for people who prefer reduced motion.
 */
function card(w, h, label, body, css = "") {
  const [left, top] = [20, 16];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${left} ${top} ${w - left} ${h - top}" width="${w - left}" height="${h - top}" role="img" aria-label="${esc(label)}">
<style>
text { font-family: ${FONT}; font-variant-numeric: tabular-nums; }
.in { opacity: 0; animation: in .5s ease-out forwards; }
@keyframes in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
${css}
@media (prefers-reduced-motion: reduce) { .in, .c, .now { animation: none; opacity: 1; } }
</style>
${body}
</svg>`;
}

// ---------------------------------------------------------------- 1. calendar

// The narrow version keeps the cells the same size and shows only the latest
// weeks, so the squares stay readable on a phone instead of shrinking to dots.
const NARROW_WEEKS = 22;

/*
 * Fixed: 28DEC2026
 * Purpose: 글씨를 키우고, 테두리가 없어져 남은 오른쪽 여백을 잘라 본문 폭에 맞춘다.
 * Expected Effect: The calendar lines up with both edges of the text and its labels are easier to read.
 */
function calendarCard(theme, d, narrow = false) {
  const t = THEMES[theme];
  const H = 204, cell = 11, step = 14, oy = 68;
  const weeks = narrow ? Math.min(NARROW_WEEKS, d.grid.length) : d.grid.length;
  const skip = d.grid.length - weeks;
  const grid = d.grid.slice(skip);
  const months = d.months.map((m) => ({ ...m, col: m.col - skip })).filter((m) => m.col >= 0);
  const ox = narrow ? 51 : 53;
  const W = narrow ? ox + weeks * step + 18 : 832;
  const right = W - 20;
  let b = "";
  b += T(20, 34, narrow ? `Last ${weeks} weeks` : "Contributions in the last year", 15, t.ink, 'font-weight="600"');
  b += T(right, 34, narrow ? `${num(d.total)} in 12 months` : `${num(d.total)} across ${USERS.length} accounts`, 12, t.muted, 'text-anchor="end"');
  for (const [r, lab] of [[1, "Mon"], [3, "Wed"], [5, "Fri"]]) b += T(20, oy + r * step + 10, lab, 12, t.muted);
  for (const m of months) b += T(ox + m.col * step, 59, m.label, 12, t.muted);
  let css = `.c { transform-box: fill-box; transform-origin: center; animation: wave 9s ease-in-out infinite; }
@keyframes wave { 0%, 10%, 100% { transform: scale(1); } 5% { transform: scale(.5); } }
.now { animation: now 1.8s ease-in-out infinite; }
@keyframes now { 0%, 100% { opacity: 1; } 50% { opacity: .25; } }`;
  grid.forEach((col, ci) => {
    css += `\n.k${ci} .c { animation-delay: ${(1.6 + ci * 0.03).toFixed(2)}s; }`;
    b += `<g class="in k${ci}" style="animation-delay:${ci * 14}ms">`;
    col.forEach((day, ri) => {
      if (!day) return;
      b += `<rect class="c" x="${ox + ci * step}" y="${oy + ri * step}" width="${cell}" height="${cell}" rx="2.5" fill="${t.scale[day.level]}"><title>${day.date}: ${day.count}</title></rect>`;
    });
    b += `</g>`;
  });
  const last = grid.length - 1, lr = grid[last].findLastIndex((x) => x);
  b += `<rect class="now" x="${ox + last * step - 2}" y="${oy + lr * step - 2}" width="${cell + 4}" height="${cell + 4}" rx="4" fill="none" stroke="${t.accent}" stroke-width="1.5"/>`;
  const note = narrow ? "Both accounts, redrawn nightly"
    : d.restricted > 0 ? "Both accounts combined, private contributions included, redrawn every night" : "Both accounts combined, redrawn every night";
  b += T(20, 191, note, 12, t.muted);
  const lx = right - 5 * step - 33;
  b += T(lx - 6, 191, "Less", 12, t.muted, 'text-anchor="end"');
  t.scale.forEach((c, i) => { b += `<rect x="${lx + i * step}" y="181" width="${cell}" height="${cell}" rx="2.5" fill="${c}"/>`; });
  b += T(lx + 5 * step + 2, 191, "More", 12, t.muted);
  return card(right + 2, H, `${d.total} contributions in the last year across ${USERS.join(" and ")}`, b, css);
}

// ---------------------------------------------------------------- 2. stats

/*
 * Fixed: 28DEC2026
 * Purpose: 휴대폰에서 9px까지 작아지던 글씨를 키우고, LeetCode 난이도 설명을 막대 아래로 내린다.
 * Expected Effect: The labels stay readable when the chart shrinks to phone width.
 */
function statsCard(theme, d) {
  const t = THEMES[theme];
  const W = 408, H = 264;
  let b = "";
  b += T(20, 34, "Last 12 months", 15, t.ink, 'font-weight="600"');
  const big = [["Contributions", num(d.total)], ["Last 30 days", num(d.last30)], ["LeetCode solved", d.leet ? num(d.leet.solved) : "-"]];
  big.forEach(([label, v], i) => {
    const x = 20 + i * 126;
    b += `<g class="in" style="animation-delay:${100 + i * 90}ms">`;
    b += T(x, 84, v, 30, t.ink, 'font-weight="700" letter-spacing="-0.5"');
    b += T(x, 106, label, 13, t.muted);
    b += `</g>`;
  });
  b += T(20, 142, "By account", 13, t.text);
  const bw = 368;
  b += `<rect x="20" y="152" width="${bw}" height="8" rx="4" fill="${t.track}"/>`;
  let x = 20;
  d.perUser.forEach((u, i) => {
    const w = d.total ? (u.total / d.total) * bw : 0;
    b += `<rect x="${x.toFixed(1)}" y="152" width="0" height="8" rx="4" fill="${t.split[i]}"><animate attributeName="width" from="0" to="${w.toFixed(1)}" dur=".9s" begin=".3s" fill="freeze"/></rect>`;
    x += w;
  });
  d.perUser.forEach((u, i) => {
    const lx = 20 + i * 172;
    b += `<circle cx="${lx + 4}" cy="176" r="4" fill="${t.split[i]}"/>`;
    b += T(lx + 13, 180.5, `${u.login} ${num(u.total)}`, 13, t.muted);
  });
  if (d.leet) {
    const L = d.leet;
    b += T(20, 212, "LeetCode by difficulty", 13, t.text);
    [["Easy", L.easy, 24], ["Medium", L.medium, 114], ["Hard", L.hard, 224]].forEach(([k, v, kx], i) => {
      b += `<circle cx="${kx}" cy="246" r="4" fill="${t.levels[i]}"/>`;
      b += T(kx + 9, 250.5, `${k} ${num(v)}`, 13, t.muted);
    });
    b += `<rect x="20" y="222" width="${bw}" height="8" rx="4" fill="${t.track}"/>`;
    let sx = 20;
    for (const [i, v] of [L.easy, L.medium, L.hard].entries()) {
      const w = L.solved ? (v / L.solved) * bw : 0;
      b += `<rect x="${sx.toFixed(1)}" y="222" width="0" height="8" rx="4" fill="${t.levels[i]}"><animate attributeName="width" from="0" to="${w.toFixed(1)}" dur=".9s" begin=".5s" fill="freeze"/></rect>`;
      sx += w;
    }
  }
  return card(W, H, `Last 12 months: ${d.total} contributions, ${d.last30} in the last 30 days`, b);
}

// ---------------------------------------------------------------- 3. recent repositories

/*
 * Fixed: 28DEC2026
 * Purpose: 휴대폰에서 9px까지 작아지던 글씨를 키우고 줄 간격을 넓힌다.
 * Expected Effect: Repository names, languages and dates stay readable at phone width.
 */
function recentCard(theme, d) {
  const t = THEMES[theme];
  const W = 408, H = 264;
  let b = "";
  b += T(20, 34, "Recently pushed", 15, t.ink, 'font-weight="600"');
  b += T(388, 34, "public repositories", 13, t.muted, 'text-anchor="end"');
  const rows = d.repos.slice(0, 6);
  rows.forEach((r, i) => {
    const y = 70 + i * 34;
    const when = ago(r.pushedAt, d.now);
    const lang = r.primaryLanguage?.name ?? "";
    b += `<g class="in" style="animation-delay:${80 + i * 70}ms">`;
    b += T(388, y, when, 13, t.muted, 'text-anchor="end"');
    if (lang) {
      b += `<circle cx="222" cy="${y - 4.5}" r="4" fill="${r.primaryLanguage.color ?? t.faint}"/>`;
      b += T(231, y, clip(lang, 13, 84), 13, t.muted);
    }
    const [owner, name] = r.nameWithOwner.split("/");
    const room = 208;
    if (widthOf(owner + "/" + name, 13) <= room) {
      b += `<text x="20" y="${y}" font-size="13"><tspan fill="${t.muted}">${esc(owner)}/</tspan><tspan fill="${t.ink}" font-weight="600">${esc(name)}</tspan></text>`;
    } else {
      b += T(20, y, clip(name, 13, room), 13, t.ink, 'font-weight="600"');
    }
    b += `</g>`;
  });
  if (!rows.length) b += T(20, 80, "No public pushes yet.", 13, t.muted);
  return card(W, H, `Recently pushed public repositories: ${rows.map((r) => r.nameWithOwner).join(", ")}`, b);
}

// ---------------------------------------------------------------- assemble

function assemble(users, leet, now) {
  const byDate = new Map();
  const perUser = [];
  let restricted = 0;
  for (const u of users) {
    const c = u.contributionsCollection;
    restricted += c.restrictedContributionsCount;
    perUser.push({ login: u.login, total: c.contributionCalendar.totalContributions });
    for (const w of c.contributionCalendar.weeks) for (const day of w.contributionDays)
      byDate.set(day.date, (byDate.get(day.date) ?? 0) + day.contributionCount);
  }
  const dates = [...byDate.keys()].sort();
  const first = new Date(dates[0] + "T00:00:00Z"), last = new Date(dates.at(-1) + "T00:00:00Z");

  const nonzero = [...byDate.values()].filter((v) => v > 0).sort((a, b) => a - b);
  const q = (p) => (nonzero.length ? nonzero[Math.min(nonzero.length - 1, Math.floor(p * nonzero.length))] : 0);
  const cut = [q(0.25), q(0.5), q(0.75)];
  const level = (v) => (v <= 0 ? 0 : 1 + cut.filter((c) => v > c).length);

  const grid = [], months = [];
  const start = new Date(first); start.setUTCDate(start.getUTCDate() - start.getUTCDay());
  let col = 0;
  for (const d = new Date(start); d <= last; col++) {
    const column = [];
    for (let r = 0; r < 7; r++, d.setUTCDate(d.getUTCDate() + 1)) {
      if (d < first || d > last) { column.push(null); continue; }
      const key = d.toISOString().slice(0, 10);
      const v = byDate.get(key) ?? 0;
      column.push({ date: key, count: v, level: level(v) });
      if (d.getUTCDate() === 1) months.push({ col: r === 0 ? col : col + 1, label: MONTHS[d.getUTCMonth()] });
    }
    grid.push(column);
  }
  const monthsShown = months.filter((m) => m.col <= grid.length - 2);

  const last30 = dates.slice(-30).reduce((sum, k) => sum + byDate.get(k), 0);
  const byMonth = new Map();
  for (const [k, v] of byDate) byMonth.set(k.slice(0, 7), (byMonth.get(k.slice(0, 7)) ?? 0) + v);
  const [bm, bc] = [...byMonth.entries()].sort((a, b) => b[1] - a[1])[0] ?? ["", 0];
  const busiest = { label: bm ? `${MONTHS_LONG[Number(bm.slice(5)) - 1]} ${bm.slice(0, 4)}` : "-", count: bc };

  const total = perUser.reduce((s, u) => s + u.total, 0);
  const seen = new Set();
  const repos = users.flatMap((u) => u.repositoriesContributedTo.nodes)
    .filter((r) => r && !r.isFork && !r.isArchived && !r.isPrivate && r.nameWithOwner !== PROFILE_REPO)
    .filter((r) => (seen.has(r.nameWithOwner) ? false : seen.add(r.nameWithOwner)))
    .sort((a, b) => new Date(b.pushedAt) - new Date(a.pushedAt));
  return { grid, months: monthsShown, total, perUser, restricted, last30, busiest, leet, repos, now };
}

// ---------------------------------------------------------------- main

const now = new Date();
const from = new Date(now.getTime() - 364 * 864e5);
const users = USERS.map((login) => gql(USER_QUERY, { login, from: from.toISOString(), to: now.toISOString() }).user);
const leet = (await leetcode(LEETCODE_USER)) ?? previous("leetcode");
const boj = (await baekjoon(BOJ_USER)) ?? previous("baekjoon");
const data = assemble(users, leet, now);

mkdirSync(OUT, { recursive: true });
for (const theme of Object.keys(THEMES)) {
  writeFileSync(join(OUT, `calendar-${theme}.svg`), calendarCard(theme, data));
  writeFileSync(join(OUT, `calendar-mobile-${theme}.svg`), calendarCard(theme, data, true));
  writeFileSync(join(OUT, `stats-${theme}.svg`), statsCard(theme, data));
  writeFileSync(join(OUT, `recent-${theme}.svg`), recentCard(theme, data));
}
writeFileSync(join(OUT, "boj.json"), JSON.stringify(bojBadge(boj), null, 2) + "\n");
writeFileSync(join(OUT, "boj-short.json"), JSON.stringify(bojBadge(boj, true), null, 2) + "\n");
writeFileSync(join(OUT, "data.json"), JSON.stringify({
  generatedAt: now.toISOString(),
  window: { from: from.toISOString().slice(0, 10), to: now.toISOString().slice(0, 10) },
  total: data.total, last30Days: data.last30, perUser: data.perUser,
  busiest: data.busiest, leetcode: data.leet, baekjoon: boj,
  recent: data.repos.slice(0, 6).map((r) => ({ repo: r.nameWithOwner, pushedAt: r.pushedAt })),
}, null, 2) + "\n");
console.log(`cards → ${OUT}/  ${data.total} contributions (${data.perUser.map((u) => `${u.login} ${u.total}`).join(", ")}), ` +
  `${data.last30} in the last 30 days, LeetCode ${data.leet?.solved ?? "n/a"}, Baekjoon ${boj ? bojTier(boj.rating).name : "n/a"}`);
