// Tạo hàng đợi Instagram (tiếng Nhật) từ docs/sns/lich-12-2026.json và docs/sns/reels/reels.json.
// Chạy: node tools/sns-ig-queue.mjs  → docs/sns/instagram/ig-queue.json + ig-queue.md
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const j = JSON.parse(readFileSync(join(ROOT, "docs/sns/lich-12-2026.json"), "utf8"));
const R = JSON.parse(readFileSync(join(ROOT, "docs/sns/reels/reels.json"), "utf8"));

// Instagram giới hạn 5 hashtag/bài (từ 12/2025): khu vực, quận, kỹ thuật, mùa/khai trương, thương hiệu
const TECH = [[/フェイシャル|保湿|肌/, "#竹ノ塚エステ"], [/フット/, "#フットネイル"], [/マグネット|フラッシュ/, "#マグネットネイル"],
  [/長さ出し/, "#長さ出し"], [/定額|Simple|Trend/, "#定額ネイル"], [/ワンカラー/, "#ワンカラーネイル"], [/ハンドクリーム/, "#ハンドケア"]];
const tags = t => {
  if (/ムダ毛/.test(t)) return ["#竹ノ塚", "#足立区美容", "#ムダ毛ケア", "#新規オープン", "#yumebeautyspa"].join(" "); // 3/12: bài ムダ毛ケア (05b)
  const tech = (TECH.find(([re]) => re.test(t)) || [0, "#ジェルネイル"])[1];
  const season = /オープン|先着|初回|ご予約受付|グランド|あと\d+日/.test(t) ? "#新規オープン" : "#冬ネイル";
  return ["#竹ノ塚ネイル", "#足立区ネイル", tech, season, "#yumebeautyspa"].join(" ");
};
// Link trong chú thích Instagram không bấm được: bỏ dòng ご予約/ご相談/link/hashtag cũ, thay bằng một dòng "プロフィールのリンクから".
const caption = (ja, note) => ja.split("\n")
  .filter(l => !/^(ご予約|ご相談|LINE)[：:]|^#|^※映像|^※写真|yumebeautyspa\.com|https?:\/\//.test(l.trim()))
  .join("\n").replace(/\n{3,}/g, "\n\n").trim() +
  `\n\nご予約・ご相談はプロフィールのリンク（WEB予約／LINE @534zwthb）から。\n${note}\n\n` + tags(ja);

const feed = j.posts.map(p => ({ kind: "feed", id: p.id, date: p.date, time: p.time,
  media: p.img === "canva" ? `docs/sns/canva/ja-${p.id}.png` : `docs/sns/posts/${p.id}-ja.png`,
  caption: caption(p.ja, "※写真はイメージです") }));
const reels = R.reels.map(r => ({ kind: "reel", id: r.id, date: r.date, time: r.time,
  media: `docs/sns/reels/out/${r.id}-ja.mp4`, caption: caption(r.ja, "※映像はイメージです") }));
const key = o => o.date.split("/").reverse().join("") + o.time;
const all = [...feed, ...reels].sort((a, b) => key(a).localeCompare(key(b)));

mkdirSync(join(ROOT, "docs/sns/instagram"), { recursive: true });
writeFileSync(join(ROOT, "docs/sns/instagram/ig-queue.json"), JSON.stringify(all, null, 1) + "\n", "utf8");
let md = `# Hàng đợi Instagram @yumebeautyspanail (tiếng Nhật)

Tạo bằng \`node tools/sns-ig-queue.mjs\` từ \`docs/sns/lich-12-2026.json\` (${feed.length} bài ảnh) và \`docs/sns/reels/reels.json\` (${reels.length} Reels). Không sửa tay tệp này.

- Link trong chú thích Instagram không bấm được, nên mọi bài ghi "プロフィールのリンクから".
- Mỗi bài đúng 5 hashtag (Instagram giới hạn 5 từ 12/2025): khu vực, quận, kỹ thuật, mùa/khai trương, thương hiệu.
- Ảnh 1080×1350 (4:5). Reels 1080×1920, tệp ở \`docs/sns/reels/out/\` (dựng bằng \`node tools/sns-reels.mjs\`).
- Đăng khi tài khoản đã nối vào Trang JA. Bài đã qua ngày thì bỏ, giữ 1–3 bài/ngày; chia sẻ bài 12:00 lên Story.
- Ghim 3 bài: 01a (khai trương), r1 (Reel ngày nhận khách), 10a (bảng giá).

Tiểu sử đề xuất (150 ký tự):
竹ノ塚駅東口 徒歩1分｜ネイル＆フェイシャル
12/12 ご来店受付開始・12/19 GRAND OPEN
初回ワンカラー¥4,500／先着50名様さらに500円引き
10:00–22:00（最終受付20:30）
▼WEB予約・LINE @534zwthb
Link: https://yumebeautyspa.com/

`;
for (const o of all) md += `## ${o.kind === "reel" ? "🎬 Reel" : "Ảnh"} ${o.id} · ${o.date} ${o.time}\nTệp: \`${o.media}\`\n\n${o.caption}\n\n`;
writeFileSync(join(ROOT, "docs/sns/instagram/ig-queue.md"), md, "utf8");
console.log(`ig: ${feed.length} ảnh + ${reels.length} reels`);
