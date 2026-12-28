/*
 * Date: 28DEC2026
 * Author: Jung Minkyu
 * Purpose: 배너와 버튼이 함께 쓰는 그리기 도구. 글자를 윤곽선으로 그리고 별 모양을 만든다.
 */
// Shared by build-banners.mjs and build-buttons.mjs, so both use the same lettering.
// Large type is drawn from scripts/lettering.json (see make-lettering.py).
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FACES = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "lettering.json"), "utf8"));

export const n = (v) => String(Number(v.toFixed(2)));
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Moves an absolute path sideways. Font outlines only use M, L, H, V, Q, C and Z.
function shift(path, dx) {
  return path.replace(/([MLHVQCZ])([^MLHVQCZ]*)/g, (_, cmd, args) => {
    const nums = args.match(/-?[\d.]+/g) ?? [];
    return cmd + nums.map((v, i) => (cmd === "H" || (cmd !== "V" && i % 2 === 0) ? n(Number(v) + dx) : v)).join(" ");
  });
}

// Sets one line of large type. Returns the markup and the width it takes up.
export function type(face, s, x, y, size, fill, tracking = 0) {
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

// A five-pointed star as a path.
export function star(cx, cy, r) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const q = i % 2 ? r * 0.42 : r;
    return `${n(cx + q * Math.cos(a))} ${n(cy + q * Math.sin(a))}`;
  });
  return `M${points.join("L")}Z`;
}
