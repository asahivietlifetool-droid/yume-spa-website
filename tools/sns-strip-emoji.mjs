// Bỏ icon/emoji khỏi chữ bài đăng (giám đốc 1/12: "bỏ mấy cái icon kiểu AI đi").
// Giữ ①②③ và ※. Tiếng Nhật: icon đứng sau chữ (không phải dấu câu) thì thay bằng "。".
// Sửa: docs/sns/rewrite/lo*.json, docs/sns/lich-12-2026.json (+ .js), docs/sns/fb-queue.json.
// Chạy: node tools/sns-strip-emoji.mjs [--out <tệp.json>]  (--out: ghi các bài đã đổi để dán lại lên FB/X)
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const EMO = "(?:[\\u{1F000}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{2B50}\\u{2B55}]\\uFE0F?(?:\\u200D[\\u{1F000}-\\u{1FAFF}\\u{2600}-\\u{27BF}]\\uFE0F?)*)";
const RUN = new RegExp(`[ \\t]*${EMO}(?:[ \\t]*${EMO})*[ \\t]*`, "gu");
const JA_PUNCT = /[。、！？!?」』）)\]】〜～…・:：]$/u;

export function strip(text, lang) {
  if (!text) return text;
  return text
    .split("\n")
    .map((line) => {
      let out = "";
      let last = 0;
      for (const m of line.matchAll(RUN)) {
        const before = line.slice(last, m.index);
        out += before;
        const atStart = out.trim() === "";
        const atEnd = line.slice(m.index + m[0].length).trim() === "";
        if (lang === "ja" || lang === "x") {
          const prev = out.trimEnd();
          const tok = prev.split(/\s/).pop() || "";
          const latin = tok.startsWith("#") || /https?:\/\//.test(tok) || /[A-Za-z0-9]$/.test(prev);
          if (atStart || JA_PUNCT.test(prev)) out = prev;
          else if (latin) out = prev + (atEnd ? "" : " ");
          else out = prev + "。";
        } else {
          out = out.trimEnd();
          if (!atStart && !atEnd) out += " ";
        }
        last = m.index + m[0].length;
      }
      out += line.slice(last);
      return out.replace(/[ \t]+$/u, "").replace(/^[ \t]+/u, "");
    })
    .join("\n");
}

// Chỉ sửa tệp khi chạy trực tiếp; `import { strip }` thì không đụng gì.
if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) main();

function main() {
const outIdx = process.argv.indexOf("--out");
const changed = { ja: {}, vi: {}, en: {}, x: {} };
let n = 0;
const fix = (obj, key, lang, id) => {
  const s = strip(obj[key], lang);
  if (s !== obj[key]) {
    obj[key] = s;
    n++;
    if (id) changed[lang][id] = s;
  }
};

const dir = join(ROOT, "docs/sns/rewrite");
for (const f of readdirSync(dir).filter((f) => /^lo\d+\.json$/.test(f))) {
  const p = join(dir, f);
  const lo = JSON.parse(readFileSync(p, "utf8"));
  for (const lang of ["ja", "vi", "en", "x"]) for (const id of Object.keys(lo[lang] || {})) fix(lo[lang], id, lang);
  writeFileSync(p, JSON.stringify(lo, null, 1) + "\n", "utf8");
}
const lichPath = join(ROOT, "docs/sns/lich-12-2026.json");
const lich = JSON.parse(readFileSync(lichPath, "utf8"));
for (const post of lich.posts) for (const lang of ["ja", "vi", "en", "x"]) fix(post, lang, lang, post.id);
writeFileSync(lichPath, JSON.stringify(lich, null, 1) + "\n", "utf8");
writeFileSync(join(ROOT, "docs/sns/lich-12-2026.js"), "window.LICH = " + JSON.stringify(lich) + ";", "utf8");
const fbPath = join(ROOT, "docs/sns/fb-queue.json");
const fb = JSON.parse(readFileSync(fbPath, "utf8"));
for (const lang of Object.keys(fb)) for (const q of fb[lang]) fix(q, "text", lang);
writeFileSync(fbPath, JSON.stringify(fb, null, 1) + "\n", "utf8");
if (outIdx > 0) writeFileSync(process.argv[outIdx + 1], JSON.stringify(changed), "utf8");
console.log(`strip-emoji: sửa ${n} đoạn; bài lịch đổi: ja ${Object.keys(changed.ja).length}, vi ${Object.keys(changed.vi).length}, en ${Object.keys(changed.en).length}, x ${Object.keys(changed.x).length}`);
}
