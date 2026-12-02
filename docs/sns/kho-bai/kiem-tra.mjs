// Tự kiểm kho bài trước khi gửi duyệt.  node docs/sns/kho-bai/kiem-tra.mjs [tuan-20-26-12] [the-20-26-12]
// Kiểm: emoji/icon, từ cấm, hashtag IG ≤5 + #yumebeautyspa cuối, câu link IG, ảnh tồn tại, nhãn ảnh minh họa,
// giá/thời lượng khớp assets/js/menu-data.js, X ≤130 ký tự + ≤2 hashtag, số bài/ngày, giờ đăng, khoảng cách IG ≥3 giờ, đếm nhóm/dịch vụ.
import { readFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, "../../..");
const [WEEK = "tuan-20-26-12", CARDS = "the-20-26-12"] = process.argv.slice(2);
const posts = JSON.parse(readFileSync(join(HERE, WEEK + ".json"), "utf8"));
const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(ROOT, "assets/js/menu-data.js"), "utf8"), ctx);
const M = ctx.window.YUME_MENU;
vm.runInNewContext(readFileSync(join(HERE, CARDS + ".js"), "utf8"), ctx);
const CARD = ctx.window.KHO_THE;

const errs = [], warns = [];
const E = (id, m) => errs.push(`${id}: ${m}`), W = (id, m) => warns.push(`${id}: ${m}`);

// --- dữ liệu menu: tên (ja/vi/en) → giá, thời lượng
const items = [];
for (const c of M.cats) for (const it of c.items) items.push({ names: Object.values(it.n), price: it.price, min: it.min });
for (const it of M.sets.items) items.push({ names: Object.values(it.n), price: it.price, sum: it.sum });
for (const it of M.opening.items) items.push({ names: Object.values(it.n), price: it.price, opening: true });
const PRICES = new Set(items.flatMap(i => [i.price, i.sum]).filter(Boolean));
PRICES.add(500); PRICES.add(1000); // 500円引き (先着50名様, menu-data.js opening.cond) và thẻ tích điểm (BAN-GIAO 2/12: 500/500/1,000)
const MINS = new Set(items.map(i => i.min).filter(Boolean));
[1, 5, 11, 30].forEach(n => MINS.add(n)); // 徒歩1分, 5分前, 北千住約11分, 20:30 không tính (không có 分)
// tên rút gọn hay dùng trong bài → tên trong menu
const ALIAS = { "ラメグラデーション": "ラメグラデーション", "ラメグラ": "ワンカラー・ラメグラ", "マグネット": "マグネット・フラッシュ", "Magnet": "Magnet · flash", "Mắt mèo": "Mắt mèo · flash",
  "ベーシック保湿": "ベーシック保湿フェイシャル", "他店ソフトジェルの付け替え": "他店ソフトジェル付替オフ", "定額Simple": "Simple", "定額 Simple": "Simple", "Trend": "Trend", "Premium": "Premium", "Simple": "Simple" };

const EMOJI = s => [...s].filter(ch => { const c = ch.codePointAt(0); return c >= 0x1F000 || (c >= 0x2600 && c <= 0x27BF) || c === 0xFE0F || c === 0x200D || (c >= 0x2190 && c <= 0x21FF) || (c >= 0x2B00 && c <= 0x2BFF); });
const BANNED = [/治療/, /治す/, /改善/, /医療(?!行為)/, /美白/, /小顔/, /アンチエイジング/, /若返り/, /デトックス/, /永久/, /効果/, /必ず/, /マッサージ/, /No\.1/i, /脱毛/, /レーザー/, /ニードル/, /光脱毛/, /\bIPL\b/, /laser/i, /permanent/i,
  /anti-?aging/i, /whitening/i, /\bcure\b/i, /guarantee/i, /(?<!medical )treatment/i, /vĩnh viễn/i, /triệt/i, /điều trị/i, /trắng da/i, /cam kết/i, /通常価格/, /→/, /tụi mình nói tiếng Việt/i];
const checkText = (id, s, where) => {
  const em = EMOJI(s); if (em.length) E(id, `${where} có emoji/icon: ${[...new Set(em)].join(" ")}`);
  for (const re of BANNED) if (re.test(s)) E(id, `${where} có từ cấm/rủi ro: ${re}`);
};
const yen = s => [...s.matchAll(/(?:¥|￥)\s?([\d,]+)|([\d,]+)\s?円/g)].map(m => ({ v: +(m[1] || m[2]).replace(/,/g, ""), i: m.index }));

// --- kiểm từng bài
const CH = { ig: ["12:00", "17:00", "20:30"], "fb-vi": ["21:00"], "fb-en": ["19:00"], x: ["08:00", "12:30"], threads: ["12:00", "22:00"] };
const GROUPS = ["meo", "xu-huong", "chuyen-phiem", "mau-hau-truong", "tuong-tac", "uu-dai"], SERV = ["nail", "facial", "datsumo", "mixed"], FMT = ["image", "carousel", "reel-idea", "text"];
const ids = new Set();
for (const p of posts) {
  const id = p.id;
  if (ids.has(id)) E(id, "trùng id"); ids.add(id);
  for (const f of ["id", "date", "time", "channel", "group", "service", "format", "caption", "images", "notes"]) if (!(f in p)) E(id, "thiếu trường " + f);
  if (!CH[p.channel]) E(id, "channel lạ " + p.channel); else if (!CH[p.channel].includes(p.time)) E(id, `giờ ${p.time} không đúng lịch kênh ${p.channel}`);
  if (!GROUPS.includes(p.group)) E(id, "group lạ " + p.group);
  if (!SERV.includes(p.service)) E(id, "service lạ " + p.service);
  if (!FMT.includes(p.format)) E(id, "format lạ " + p.format);
  if (!/^2026-12-(2[0-6])$/.test(p.date)) E(id, "ngày ngoài 20–26/12: " + p.date);
  const cap = p.caption;
  checkText(id, cap, "caption");
  const tags = cap.match(/#[^\s#]+/g) || [];
  if (p.channel === "ig") {
    if (tags.length > 5) E(id, `IG ${tags.length} hashtag (>5)`);
    if (tags[tags.length - 1] !== "#yumebeautyspa") E(id, "IG hashtag cuối không phải #yumebeautyspa");
    // ムダ毛ケア chưa đặt lịch online được → chấp nhận câu chỉ dẫn LINE (sửa theo ChatGPT YUME-COPY-07)
    const linkOk = cap.includes("ご予約・ご相談はプロフィールのリンク（WEB予約／LINE @534zwthb）から。") || (p.service === "datsumo" && cap.includes("プロフィールのリンク（LINE @534zwthb）"));
    if (!linkOk) E(id, "IG thiếu câu link chuẩn");
    if (/https?:\/\//.test(cap)) E(id, "IG có URL trong caption");
  }
  if (p.channel === "x") {
    const n = [...cap].length; if (n > 130) E(id, `X dài ${n} ký tự (>130)`);
    if (tags.length > 2) E(id, `X ${tags.length} hashtag (>2)`);
  }
  if (p.channel === "threads" && tags.length) W(id, "Threads có hashtag");
  if (p.channel === "fb-vi" && /tiếng Việt|người Việt/.test(cap) && !cap.includes("Chủ tiệm là người Nhật, có nhân viên người Việt hỗ trợ")) E(id, "VI thiếu câu chuẩn về nhân viên người Việt");
  if (/先着50|50 khách|first 50/i.test(cap) && !/定員|hết khi đủ|ends once/.test(cap)) E(id, "nhắc 50 khách đầu mà không nói hết suất khi đủ");
  if (p.service === "datsumo" && /[¥￥]|円|\d+\s?(分|phút|min)/.test(cap)) E(id, "bài ムダ毛ケア có giá/thời lượng");
  if (p.service === "datsumo" && p.channel !== "fb-vi" && p.channel !== "fb-en" && !cap.includes("ムダ毛ケア")) W(id, "bài ムダ毛ケア không dùng chữ ムダ毛ケア");
  // ảnh
  if (["ig", "fb-vi", "fb-en"].includes(p.channel) && !p.images.length) E(id, "IG/FB không có ảnh");
  if (p.format === "carousel" && (p.images.length < 3 || p.images.length > 6)) E(id, `carousel ${p.images.length} trang (cần 3–6)`);
  let usesPhoto = false;
  for (const im of p.images) {
    if (!existsSync(join(ROOT, im))) E(id, "thiếu tệp ảnh " + im);
    const cid = im.split("/").pop().replace(/\.png$/, "");
    const c = CARD[cid];
    if (!c) { W(id, "ảnh không thuộc bộ thẻ: " + im); continue; }
    if ((c.photos && c.photos.length) || (c.opts && c.opts.some(o => o.photo))) usesPhoto = true;
  }
  const label = { ig: "※写真はイメージです", "fb-vi": "Ảnh minh họa", "fb-en": "Photos are for illustration" }[p.channel];
  if (label && usesPhoto && !cap.includes(label)) E(id, "dùng ảnh chụp mà caption thiếu nhãn: " + label);
  if (p.channel === "ig" && !usesPhoto && cap.includes("※写真はイメージです")) W(id, "thẻ chữ (không ảnh chụp) nhưng caption có ※写真はイメージです");
  // giá: mỗi số tiền phải là giá trong menu-data.js; nếu đoạn chữ trước nó có tên món thì phải khớp giá của món đó
  const ys = yen(cap);
  ys.forEach((y, k) => {
    if (!PRICES.has(y.v)) { E(id, `giá ¥${y.v} không có trong menu-data.js`); return; }
    const seg = cap.slice(k ? ys[k - 1].i : Math.max(0, cap.lastIndexOf("\n", y.i)), y.i);
    // món "khớp" đoạn chữ: có ít nhất một từ đặc trưng của tên món (≥3 ký tự, bỏ từ chung) xuất hiện trong đoạn
    const GENERIC = new Set(["ジェル", "ネイル", "ハンド", "フット", "オフ", "ケア", "colour", "design", "nail", "nails", "móng", "một", "màu", "with", "from", "phút", "Yume", "Yumeの"]);
    const toks = n => n.split(/[\s・·/／＋+,，()（）〜]+/).filter(t => [...t].length >= 3 && !GENERIC.has(t));
    let found = items.filter(it => it.names.some(n => toks(n).some(t => seg.includes(t))));
    for (const a in ALIAS) if (seg.includes(a)) found = found.concat(items.filter(it => it.names.includes(ALIAS[a])));
    if (found.length && !found.some(it => it.price === y.v || it.sum === y.v) && ![500, 1000].includes(y.v)) E(id, `¥${y.v} không khớp món trong đoạn "${seg.trim().slice(-30)}"`);
  });
  for (const m of cap.matchAll(/(\d+)\s?(分|phút|min)/g)) if (!MINS.has(+m[1])) E(id, `thời lượng ${m[1]}${m[2]} không có trong menu-data.js`);
}

// --- thẻ ảnh: emoji, từ cấm, giá
for (const [cid, c] of Object.entries(CARD)) {
  const s = JSON.stringify(c);
  checkText("thẻ " + cid, s.replace(/linear-gradient|radial-gradient/g, ""), "thẻ");
  for (const y of yen(s)) if (!PRICES.has(y.v)) E("thẻ " + cid, `giá ¥${y.v} không có trong menu-data.js`);
}

// --- lịch: mỗi ngày đúng số bài, IG cách ≥3 giờ
const days = [...new Set(posts.map(p => p.date))].sort();
const need = { ig: 3, "fb-vi": 1, "fb-en": 1, x: 2, threads: 2 };
for (const d of days) {
  for (const ch in need) {
    const ps = posts.filter(p => p.date === d && p.channel === ch);
    if (ps.length !== need[ch]) E(d, `${ch}: ${ps.length} bài (cần ${need[ch]})`);
    if (ch === "ig") {
      const t = ps.map(p => { const [h, m] = p.time.split(":"); return +h * 60 + +m; }).sort((a, b) => a - b);
      for (let i = 1; i < t.length; i++) if (t[i] - t[i - 1] < 180) E(d, "IG hai bài cách nhau < 3 giờ");
    }
  }
}
if (days.length !== 7) E("lịch", `có ${days.length} ngày (cần 7)`);
const ig = posts.filter(p => p.channel === "ig");
const promo = ig.filter(p => p.group === "uu-dai").length;
if (promo > 3) E("IG", `ưu đãi ${promo}/21 (>3)`);

// --- báo cáo
const count = (arr, k) => arr.reduce((o, p) => ((o[p[k]] = (o[p[k]] || 0) + 1), o), {});
console.log("Số bài theo kênh:", count(posts, "channel"));
console.log("Theo nhóm (tổng):", count(posts, "group"));
for (const ch of Object.keys(need)) {
  const ps = posts.filter(p => p.channel === ch);
  console.log(`  ${ch.padEnd(7)} nhóm:`, JSON.stringify(count(ps, "group")), " dịch vụ:", JSON.stringify(count(ps, "service")));
}
console.log("Theo dịch vụ (tổng):", count(posts, "service"));
console.log("Ảnh:", posts.reduce((n, p) => n + p.images.length, 0), "tệp,", Object.keys(CARD).length, "thẻ");
warns.forEach(w => console.log("CẢNH BÁO  " + w));
errs.forEach(e => console.log("LỖI      " + e));
console.log(errs.length ? `\n${errs.length} lỗi` : "\nKhông có lỗi.");
process.exit(errs.length ? 1 : 0);
