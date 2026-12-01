// Hàng đợi Threads (tiếng Nhật) từ docs/sns/lich-12-2026.json + docs/sns/reels/reels.json.
// Threads: tối đa 500 ký tự, link bấm được, 1 thẻ chủ đề (topic). Tài khoản Threads: @yumebeautyspa_takenotsuka (đăng nhập bằng Instagram mới, 2/12/2026).
// Chạy: node tools/sns-threads-queue.mjs → docs/sns/threads/threads-queue.md
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const j = JSON.parse(readFileSync(join(ROOT, "docs/sns/lich-12-2026.json"), "utf8"));
const R = JSON.parse(readFileSync(join(ROOT, "docs/sns/reels/reels.json"), "utf8"));
const clean = (s) => s.split("\n").filter((l) => !/^#/.test(l.trim())).join("\n").replace(/\n{3,}/g, "\n\n").trim();
const topic = (t) => /フェイシャル|保湿/.test(t) ? "竹ノ塚エステ" : /フット/.test(t) ? "フットネイル" : "竹ノ塚ネイル";
const posts = [
  ...j.posts.map((p) => ({ id: p.id, date: p.date, time: p.time, media: p.img === "canva" ? `docs/sns/canva/ja-${p.id}.png` : `docs/sns/posts/${p.id}-ja.png`, text: clean(p.ja) })),
  ...R.reels.map((r) => ({ id: r.id, date: r.date, time: r.time, media: `docs/sns/reels/out/${r.id}-ja.mp4`, text: clean(r.ja) }))
].sort((a, b) => (a.date.split("/").reverse().join("") + a.time).localeCompare(b.date.split("/").reverse().join("") + b.time));
for (const p of posts) if ([...p.text].length > 500) throw new Error(`${p.id}: quá 500 ký tự`);
mkdirSync(join(ROOT, "docs/sns/threads"), { recursive: true });
let md = `# Hàng đợi Threads (tiếng Nhật)

Tạo bằng \`node tools/sns-threads-queue.mjs\`. Không sửa tay. ${posts.length} bài (ảnh + Reels), cùng lịch với X.

- Tài khoản Threads @yumebeautyspa_takenotsuka (đăng nhập bằng Instagram mới, 2/12/2026). Agent không nhập mật khẩu.
- Threads chỉ cho hẹn tối đa 25 bài cùng lúc: trạng thái hẹn giờ ở \`lich-threads.json\`, cách nạp ở \`HEN-GIO-THREADS.md\`.
- Hồ sơ đề xuất: giống tiểu sử Instagram trong \`docs/sns/instagram/ig-queue.md\`; link https://yumebeautyspa.com/.
- Mỗi bài: chữ dưới đây + tệp ảnh/video + 1 thẻ chủ đề (gợi ý ở cuối mỗi bài). Threads web có hẹn giờ (nút "…" → Lên lịch).
- Bài đầu tiên nên đăng ngay: bài giới thiệu giống bài ghim trên X (ảnh \`docs/sns/canva/ja-10a.png\`).

`;
for (const p of posts) md += `## ${p.id} · ${p.date} ${p.time}\nTệp: \`${p.media}\` · Chủ đề: ${topic(p.text)}\n\n${p.text}\n\n`;
writeFileSync(join(ROOT, "docs/sns/threads/threads-queue.md"), md, "utf8");
console.log(`threads: ${posts.length} bài`);
