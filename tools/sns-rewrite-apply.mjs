// Áp chữ đã viết lại (docs/sns/rewrite/lo*.json) vào nguồn lịch đăng.
// lo*.json: { ja: {id: text}, vi: {...}, en: {...}, x: {id: text} } – chữ đã qua ChatGPT + Claude tự kiểm, đã đăng/sửa trên FB/X.
// Cập nhật: docs/sns/lich-12-2026.json (ja/vi/en/x), docs/sns/fb-queue.json (text), docs/sns/lich-12-2026.js.
// Chạy: node tools/sns-rewrite-apply.mjs  (sau đó chạy lại sns-ig-queue.mjs, sns-threads-queue.mjs)
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const dir = join(ROOT, "docs/sns/rewrite");
const lichPath = join(ROOT, "docs/sns/lich-12-2026.json");
const fbPath = join(ROOT, "docs/sns/fb-queue.json");
const lich = JSON.parse(readFileSync(lichPath, "utf8"));
const fb = JSON.parse(readFileSync(fbPath, "utf8"));
let n = 0;
for (const f of readdirSync(dir).filter((f) => /^lo\d+\.json$/.test(f)).sort()) {
  const lo = JSON.parse(readFileSync(join(dir, f), "utf8"));
  for (const lang of ["ja", "vi", "en", "x"]) {
    for (const [id, text] of Object.entries(lo[lang] || {})) {
      const p = lich.posts.find((p) => p.id === id);
      if (!p) throw new Error(`${f}: không có bài ${id}`);
      p[lang] = text;
      n++;
      if (lang !== "x" && fb[lang]) {
        const q = fb[lang].find((q) => q.id === id);
        if (q) q.text = text;
      }
    }
  }
}
writeFileSync(lichPath, JSON.stringify(lich, null, 1) + "\n", "utf8");
writeFileSync(fbPath, JSON.stringify(fb, null, 1) + "\n", "utf8");
writeFileSync(join(ROOT, "docs/sns/lich-12-2026.js"), "window.LICH = " + JSON.stringify(lich) + ";", "utf8");
console.log(`rewrite: áp ${n} đoạn chữ`);
