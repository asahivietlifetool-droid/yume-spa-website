// Tự kiểm chiến dịch da mặt + triệt lông.  node docs/sns/kho-bai/kiem-tra-da-long.mjs [da-long-19-12.json]  (mặc định da-long-06-12.json)
// Kiểm: emoji, từ cấm (脱毛/triệt lông được phép từ 3/12), giá ¥ có trong menu-data.js, IG ≤5 hashtag, X ≤140 ký tự, thẻ tồn tại,
// bài facial có câu 医療行為/y tế, bài triệt lông có 個人差 / mỗi người một khác / results vary.
import { readFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, "../../..");
const FILE = process.argv[2] || "da-long-06-12.json";
const posts = JSON.parse(readFileSync(join(HERE, FILE), "utf8"));
const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(ROOT, "assets/js/menu-data.js"), "utf8"), ctx);
vm.runInNewContext(readFileSync(join(HERE, "the-da-long.js"), "utf8"), ctx);
const M = ctx.window.YUME_MENU, CARD = ctx.window.KHO_THE;

const PRICES = new Set([500, 1000]);
for (const c of M.cats) for (const it of c.items) for (const k of ["price", "six", "twelve", "five"]) if (it[k]) PRICES.add(it[k]);
for (const it of M.opening.items) PRICES.add(it.price);

const BANNED = [/治療/, /治す/, /治る/, /改善/, /医療(?!行為)/, /美白/, /小顔/, /アンチエイジング/, /若返/, /デトックス/, /永久/, /効果/, /必ず/, /マッサージ/, /No\.1/i,
  /消える/, /跡が/, /レーザー/, /ニードル/, /\bIPL\b/, /laser/i, /permanent/i, /anti-?aging/i, /whitening/i, /\bcure\b/i, /guarantee/i, /massage/i,
  /vĩnh viễn/i, /điều trị/i, /trị mụn/i, /hết mụn/i, /cải thiện/i, /trắng da/i, /cam kết/i, /mát xa|massage/i, /sẹo/i, /通常価格/, /→/];
const EMOJI = s => [...s].filter(ch => { const c = ch.codePointAt(0); return c >= 0x1F000 || (c >= 0x2600 && c <= 0x27BF) || c === 0xFE0F; });
const errs = [];
const E = (id, m) => errs.push(`${id}: ${m}`);
const scan = (id, s) => {
  if (EMOJI(s).length) E(id, "emoji " + EMOJI(s).join(""));
  for (const re of BANNED) if (re.test(s)) E(id, "từ cấm " + re);
  for (const m of s.matchAll(/¥\s?([\d,]+)/g)) { const v = +m[1].replace(/,/g, ""); if (!PRICES.has(v)) E(id, "giá không có trong menu-data.js: ¥" + m[1]); }
};
for (const p of posts) {
  const cap = p.caption;
  scan(p.id, cap);
  if (p.caption_fb) scan(p.id + "/fb", p.caption_fb);
  if (p.card ? !CARD[p.card] : !(p.image && existsSync(join(ROOT, p.image)))) E(p.id, "thiếu thẻ/ảnh " + (p.card || p.image));
  if (p.channel === "google" && (/#|https?:|プロフィール/.test(cap) || [...cap].length > 1500)) E(p.id, "Google: không hashtag/link/プロフィール, ≤1500 ký tự");
  if (/^fb/.test(p.channel) && /プロフィール/.test(cap)) E(p.id, "FB: còn chữ プロフィール");
  // 18/12: Trang FB báo "Còn 0 liên kết" (hết lượt bài có link trong tháng) → bài FB từ 18/12 không ghi link, chỉ ghi LINE ID + "tìm trên Google"
  const fbCap = /^fb/.test(p.channel) ? cap : p.caption_fb;
  if (fbCap && p.date >= "2026-12-18" && /https?:|www\.|\.com\b|line\.me/i.test(fbCap)) E(p.id, "FB: còn link (Trang hết lượt bài có link)");
  const tags = cap.match(/#[^\s#]+/g) || [];
  if (p.channel.startsWith("ig") && tags.length > 5) E(p.id, "IG >5 hashtag");
  if (p.channel === "x" && [...cap].length > 140) E(p.id, `X dài ${[...cap].length} ký tự`);
  const priced = /¥/.test(cap); // bài "mixed" chỉ bắt câu bắt buộc khi có giá (bài bình chọn không giá thì thôi)
  if ((p.service === "facial" || (p.service === "mixed" && priced)) && p.channel !== "x" && !/医療行為|y tế|medical/.test(cap)) E(p.id, "thiếu câu không phải y tế");
  if ((p.service === "datsumo" || (p.service === "mixed" && priced && /光脱毛|triệt lông|hair removal/i.test(cap))) && p.channel !== "x" && !/個人差|mỗi người một khác|results vary/.test(cap)) E(p.id, "thiếu câu kết quả tùy người");
}
for (const [id, c] of Object.entries(CARD)) scan("thẻ " + id, JSON.stringify(c).replace(/#[0-9A-F]{6}/gi, ""));
console.log(errs.length ? errs.join("\n") : `OK ${FILE}: ${posts.length} bài, ${Object.keys(CARD).length} thẻ – không emoji, không từ cấm, giá khớp menu-data.js.`);
process.exit(errs.length ? 1 : 0);
