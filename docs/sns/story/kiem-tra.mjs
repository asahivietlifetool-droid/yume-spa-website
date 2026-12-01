// Tự kiểm story trước khi gửi duyệt.  node docs/sns/story/kiem-tra.mjs [stories-3-26-12]
// Kiểm: 72 story, mỗi ngày 3/12–26/12 đúng 3 story (ja 18:00 · en 19:30 · vi 20:00), nền tảng đúng, ảnh tồn tại và đúng 1080×1920,
// không emoji/icon, không từ cấm, giá/thời lượng khớp assets/js/menu-data.js, có chữ 税込 khi có giá, điều kiện ưu đãi,
// 50 khách đầu (không nói còn suất), ムダ毛ケア không giá, đếm ngược đúng số ngày và dừng sau 19/12, ưu đãi ≤2 lần/tuần,
// không ghi giờ nghỉ cuối năm, độ dài chữ (đọc trong 3 giây). Cuối cùng in số lượng theo loại / dịch vụ / ngôn ngữ và tỷ lệ 60/25/15.
// Chữ có tràn khung hay nằm trong vùng an toàn không: node docs/sns/story/render.mjs --check (cần Chrome).
import { readFileSync, existsSync, openSync, readSync, closeSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, "../../..");
const F = process.argv[2] || "stories-3-26-12";
const S = JSON.parse(readFileSync(join(HERE, F + ".json"), "utf8"));
const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(ROOT, "assets/js/menu-data.js"), "utf8"), ctx);
const M = ctx.window.YUME_MENU;

const errs = [], warns = [];
const E = (id, m) => errs.push(`${id}: ${m}`), W = (id, m) => warns.push(`${id}: ${m}`);

// ---------- cấu hình
const AUD = {
  ja: { time: "18:00", platforms: ["Instagram @yumebeautyspa_takenotsuka", "Facebook Yume Beauty Spa & Nail 竹ノ塚"], tax: /税込/, med: /医療行為は行(いません|っておりません)/ },
  en: { time: "19:30", platforms: ["Facebook Yume Beauty Spa & Nail Tokyo"], tax: /tax incl/i, med: /do not provide medical treatment/ },
  vi: { time: "20:00", platforms: ["Facebook YUME SPA"], tax: /đã gồm thuế/i, med: /không thực hiện các hoạt động y tế/ }
};
const TYPES = ["countdown", "tip", "spotlight", "colours", "access", "hours", "line", "question", "behind", "offer", "seijin", "christmas", "yearend"];
const SERV = ["nail", "facial", "mudage", "general"];
const PHOTOS = { clear: 1, one: 1, glitter: 1, magnet: 1, mirror: 1, gradient: 1, french: 1, mens: 1, simple: 1, trend: 1, premium: 1, tips: 1, custom: 1, foot: 1, "foot-art": 1, care: 1, facial: 1,
  "gel-one": "assets/img/photos/gel-one-900.webp", "set-design": "assets/img/photos/set-design-900.webp", "foot-photo": "assets/img/photos/foot-900.webp",
  "facial-items": "assets/img/photos/facial-items-900.webp", tools: "assets/img/photos/tools-1400.webp" };
const START = Date.UTC(2026, 11, 3), DAYS = 24;
const day = d => Math.round((Date.parse(d + "T00:00:00Z") - Date.UTC(2026, 0, 1)) / 864e5);

// ---------- menu: tên theo ngôn ngữ → món
const regular = [], opening = [];
for (const c of M.cats) for (const it of c.items) if (it.price) regular.push({ cat: c.t, n: it.n, price: it.price, min: it.min, from: !!it.from });
for (const it of M.sets.items) if (it.price) regular.push({ cat: M.sets.t, n: it.n, price: it.price, sum: it.sum });
for (const it of M.opening.items) opening.push({ n: it.n, price: it.price });
// tên hiển thị dạng "nhóm + món" mà story dùng
const DISPLAY = { ja: { "定額デザイン ": "" }, vi: { "Mẫu cố định ": "" }, en: { "Set design ": "" } };
// Một tên có thể trùng nhiều món (vd. EN "Set design Trend" vừa là 定額デザイン Trend ¥7,700 vừa là món nối móng ¥13,200)
// → trả mọi món khớp, dòng giá đúng khi khớp giá + thời lượng của một trong số đó.
function findItem(name, lang, isOpening) {
  const list = isOpening ? opening : regular;
  const hit = list.filter(it => it.n[lang] === name);
  for (const p in DISPLAY[lang]) if (name.startsWith(p)) hit.push(...list.filter(it => it.n[lang] === name.slice(p.length) && it.cat && /定額|cố định|Set design/.test(it.cat[lang])));
  return hit;
}
const PRICES = new Set([...regular.flatMap(i => [i.price, i.sum]), ...opening.map(i => i.price)].filter(Boolean));
PRICES.add(500); // 先着50名様 500円引き (menu-data.js opening.cond)
const MINS = new Set(regular.map(i => i.min).filter(Boolean));
[1, 11].forEach(n => MINS.add(n)); // 徒歩1分, 北千住から約11分 (ảnh access đã duyệt)

// ---------- từ cấm / emoji
const EMOJI = s => [...s].filter(ch => { const c = ch.codePointAt(0); return c >= 0x1F000 || (c >= 0x2600 && c <= 0x27BF) || c === 0xFE0F || c === 0x200D || (c >= 0x2190 && c <= 0x21FF) || (c >= 0x2B00 && c <= 0x2BFF) || (c >= 0x2700 && c <= 0x27BF) || c === 0x2661 || c === 0x2665; });
const BANNED = [/治療/, /治す/, /改善/, /医療(?!行為)/, /美白/, /小顔/, /アンチエイジング/, /若返り/, /デトックス/, /永久/, /効果/, /必ず/, /マッサージ/, /No\.?\s?1/i, /脱毛/, /レーザー/, /光脱毛/, /ニードル/, /\bIPL\b/, /最安/, /日本一/, /絶対/,
  /laser/i, /permanent/i, /hair removal/i, /anti-?aging/i, /whitening/i, /\bcure\b/i, /guarantee/i, /(?<!medical )treatment/i, /massage/i,
  /triệt/i, /vĩnh viễn/i, /điều trị/i, /trị liệu/i, /chữa/i, /trắng da/i, /cam kết/i, /mát[- ]?xa/i, /tụi mình nói tiếng Việt/i, /通常価格/];
const HOLIDAY = /年末年始の営業|年末年始休業|休業|定休|休み(の|は)|closed on|holiday hours|nghỉ Tết|lịch nghỉ|đóng cửa (ngày|từ)/i;
const CUSTOMER = /してもらいました|行ってきました|やってもらった|I got my nails done|mình vừa đi làm/i;

const texts = s => {
  const c = s.card || {}, out = [s.headline, s.body, c.kicker, c.small];
  if (c.count) out.push(c.count.label, c.count.pre, c.count.post, String(c.count.n));
  if (c.date) out.push(c.date.big, c.date.sub);
  for (const r of c.rows || []) out.push(r[0], r[1], r[2]);
  for (const o of c.opts || []) out.push(o[0], o[1]);
  for (const w of c.swatches || []) out.push(w[1]);
  for (const b of c.boxes || []) out.push(b[0], b[1]);
  return out.filter(Boolean).join("\n");
};
const yen = s => [...s.matchAll(/(?:¥|￥)\s?([\d,]+)|([\d,]+)\s?円/g)].map(m => ({ v: +(m[1] || m[2]).replace(/,/g, ""), i: m.index }));
const width = l => [...l].reduce((n, ch) => n + (/[　-鿿＀-￯]/.test(ch) ? 1 : 0.56), 0);
const isoWeek = d => { const t = new Date(d + "T00:00:00Z"); const wd = (t.getUTCDay() + 6) % 7; t.setUTCDate(t.getUTCDate() - wd); return t.toISOString().slice(0, 10); };
function pngSize(p) {
  const fd = openSync(p, "r"), b = Buffer.alloc(24); readSync(fd, b, 0, 24, 0); closeSync(fd);
  if (b.toString("ascii", 1, 4) !== "PNG") return null;
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
}

// ---------- từng story
const ids = new Set(), offers = {};
for (const s of S) {
  const id = s.id, A = AUD[s.audience], c = s.card || {};
  if (ids.has(id)) E(id, "trùng id"); ids.add(id);
  for (const f of ["id", "date", "time", "audience", "platforms", "type", "service", "headline", "body", "image", "notes"]) if (!(f in s)) E(id, "thiếu trường " + f);
  if (!A) { E(id, "audience lạ " + s.audience); continue; }
  if (s.time !== A.time) E(id, `giờ ${s.time} (cần ${A.time})`);
  if (JSON.stringify(s.platforms) !== JSON.stringify(A.platforms)) E(id, "nền tảng sai: " + s.platforms.join(", "));
  if (!TYPES.includes(s.type)) E(id, "type lạ " + s.type);
  if (!SERV.includes(s.service)) E(id, "service lạ " + s.service);
  const di = day(s.date) - day("2026-12-03");
  if (!(di >= 0 && di < DAYS)) E(id, "ngày ngoài 3–26/12: " + s.date);
  if (id !== `st-${s.date.slice(5, 7)}${s.date.slice(8, 10)}-${s.audience}`) E(id, "id không theo mẫu st-MMDD-lang");
  if (s.image !== `docs/sns/story/img/${id}.png`) E(id, "đường dẫn ảnh không theo mẫu");

  // ảnh
  const ip = join(ROOT, s.image);
  if (!existsSync(ip)) E(id, "thiếu ảnh " + s.image);
  else { const sz = pngSize(ip); if (!sz || sz[0] !== 1080 || sz[1] !== 1920) E(id, `ảnh ${sz ? sz.join("×") : "không phải PNG"} (cần 1080×1920)`); }
  if (c.photo) {
    if (!PHOTOS[c.photo]) E(id, "ảnh nền không có trong danh sách có giấy phép: " + c.photo);
    else { const f = PHOTOS[c.photo] === 1 ? `assets/img/menu/${c.photo}-720.webp` : PHOTOS[c.photo]; if (!existsSync(join(ROOT, f))) E(id, "thiếu tệp ảnh nền " + f); }
  }

  // chữ
  const T = texts(s);
  const em = EMOJI(T + s.notes); if (em.length) E(id, "có emoji/icon: " + [...new Set(em)].join(" "));
  for (const re of BANNED) if (re.test(T)) E(id, "từ cấm/rủi ro: " + re);
  if (HOLIDAY.test(T)) E(id, "có câu về giờ nghỉ cuối năm (chưa có lịch)");
  if (CUSTOMER.test(T)) E(id, "giọng như khách hàng");
  if (c.em && !s.headline.includes(c.em)) W(id, `chữ nhấn "${c.em}" không có trong tiêu đề`);

  // độ dài (story đọc trong 3 giây)
  const hl = s.headline.replace(/\n/g, ""), lines = s.body.split("\n");
  if (lines.length > 2) E(id, `body ${lines.length} dòng (tối đa 2)`);
  if (s.audience === "ja") {
    if ([...hl].length > 40) E(id, `tiêu đề ${[...hl].length} ký tự (tối đa 40)`);
    lines.forEach((l, i) => { if (width(l) > 23.5) E(id, `body dòng ${i + 1} dài ${width(l).toFixed(1)} (tối đa 23,5 chữ toàn khổ – quá thì xuống dòng xấu)`); });
  } else {
    if (hl.length > 64) E(id, `tiêu đề ${hl.length} ký tự (tối đa 64)`);
    lines.forEach((l, i) => { if (l.length > 48) E(id, `body dòng ${i + 1} dài ${l.length} ký tự (tối đa 48)`); });
  }

  // giá
  const ys = yen(T);
  if (ys.length && !A.tax.test(T)) E(id, "có giá mà thiếu chữ 税込 / đã gồm thuế / tax incl.");
  for (const y of ys) if (!PRICES.has(y.v)) E(id, `giá ¥${y.v} không có trong menu-data.js`);
  for (const r of c.rows || []) {
    const m = r[2].match(/[\d,]+/);
    if (!/[¥￥]/.test(r[2])) continue;
    const v = +m[0].replace(/,/g, ""), isOp = r[3] === "opening";
    const hit = findItem(r[0], s.audience, isOp);
    if (!hit.length) { E(id, `dòng giá "${r[0]}" không tìm thấy trong menu-data.js (${isOp ? "opening" : "thường"})`); continue; }
    const mm = (r[1] || "").match(/\d+/);
    const it = hit.find(h => h.price === v && (!mm || h.min === +mm[0]));
    if (!it) { E(id, `"${r[0]}" ¥${v}${mm ? " " + mm[0] + " phút" : ""} ≠ menu-data.js ${hit.map(h => "¥" + h.price + (h.min ? "/" + h.min : "")).join(", ")}`); continue; }
    if (!isOp && it.min && !mm) W(id, `"${r[0]}" không ghi thời lượng`);
    const fromMark = /〜|^từ |^from /.test(r[2]);
    if (it.from && !fromMark) E(id, `"${r[0]}" là giá từ (〜/từ/from) nhưng không ghi`);
    if (!it.from && fromMark) E(id, `"${r[0]}" ghi 〜/từ/from nhưng menu là giá cố định`);
  }
  // giá trong câu chữ (ngoài bảng): đoạn chữ ngay trước số tiền có tên món thì phải khớp giá món đó
  const free = [s.headline, s.body, c.small].filter(Boolean).join("\n");
  for (const y of yen(free)) {
    const seg = free.slice(Math.max(0, free.lastIndexOf("\n", y.i)), y.i);
    const all = [...regular, ...opening];
    const found = all.filter(it => Object.values(it.n).some(n => n.length >= 3 && seg.includes(n)));
    if (found.length && !found.some(it => it.price === y.v) && y.v !== 500) E(id, `¥${y.v} không khớp món trong "${seg.trim()}"`);
  }
  for (const m of T.matchAll(/(\d+)\s?(分|phút|min)/g)) if (!MINS.has(+m[1])) E(id, `thời lượng ${m[1]}${m[2]} không có trong menu-data.js`);

  // ưu đãi khai trương
  const isOffer = s.type === "offer" || /初回限定|先着50|first-visit|first 50|lần đầu|50 khách/i.test(T);
  if (isOffer) { const k = s.audience + " " + isoWeek(s.date); (offers[k] = offers[k] || []).push(id); }
  if ((c.rows || []).some(r => r[3] === "opening")) {
    const need = { ja: [/ご新規様/, /お一人様1回/], vi: [/khách mới/, /mỗi người 1 lần/], en: [/new guests only/, /once per person/] }[s.audience];
    for (const re of need) if (!re.test(T)) E(id, "giá lần đầu thiếu điều kiện " + re);
  }
  if (/先着50|50 khách|first 50/i.test(T)) {
    if (!/定員になり次第終了|kết thúc|ends once|until places run out/i.test(T)) E(id, "nhắc 50 khách đầu mà không nói hết suất là kết thúc");
    if (/残り|あと\d+名|còn \d+ suất|còn suất|places left|spots left|still available/i.test(T)) E(id, "có câu ngụ ý còn suất");
  }
  if (/1位|top this season|top design|đứng đầu/i.test(T) && !/出典|Nguồn|Source/.test(T)) E(id, "nói xếp hạng mà không ghi nguồn");

  // ムダ毛ケア
  if (s.service === "mudage") {
    if (ys.length || /\d+\s?(分|phút|min)/.test(T)) E(id, "ムダ毛ケア có giá/thời lượng");
    if (!/LINE/.test(T)) E(id, "ムダ毛ケア không mời hỏi qua LINE");
    if (!{ ja: /ムダ毛/, vi: /chăm sóc lông/i, en: /body hair care/i }[s.audience].test(T)) E(id, "ムダ毛ケア không dùng đúng tên dịch vụ");
    if (["spotlight", "question"].includes(s.type) && !A.med.test(T)) E(id, "ムダ毛ケア thiếu câu salon thư giãn/không y tế");
  }
  if (s.service === "facial" && ys.length && !A.med.test(T)) E(id, "facial có giá mà thiếu câu salon thư giãn/không y tế");

  // đếm ngược
  if (s.type === "countdown") {
    if (day(s.date) > day("2026-12-19")) E(id, "đếm ngược sau 19/12");
    if (c.count) {
      const target = /12\/19|19\/12|19 Dec|grand|khai trương|グランド/i.test(c.count.label) ? "2026-12-19" : "2026-12-12";
      const want = day(target) - day(s.date);
      if (+c.count.n !== want) E(id, `đếm ngược ${c.count.n} ngày, đúng là ${want} (tới ${target})`);
    } else if (c.date && s.date !== "2026-12-19") E(id, "khối ngày khai trương không đúng ngày 19/12");
  } else if (c.count) E(id, "có khối đếm ngược nhưng type không phải countdown");
  if (s.type === "seijin" && day(s.date) < day("2026-12-20")) E(id, "成人式 nhận lịch từ 20/12");
  if (s.type === "question" && !/DM|inbox|message|tin nhắn|LINE/i.test(s.body)) E(id, "câu hỏi không nói cách trả lời (DM/LINE)");
}

// ---------- lịch: 24 ngày × 3 story
if (S.length !== 72) E("lịch", `${S.length} story (cần 72)`);
for (let i = 0; i < DAYS; i++) {
  const d = new Date(START + i * 864e5).toISOString().slice(0, 10);
  const ps = S.filter(s => s.date === d);
  if (ps.length !== 3) E(d, `${ps.length} story (cần 3)`);
  for (const a of Object.keys(AUD)) if (ps.filter(s => s.audience === a).length !== 1) E(d, `thiếu/thừa story ${a}`);
}
for (const [k, v] of Object.entries(offers)) if (v.length > 2) E("ưu đãi", `${k}: ${v.length} lần trong tuần (tối đa 2): ${v.join(", ")}`);

// ---------- báo cáo
const count = (arr, k) => arr.reduce((o, s) => ((o[s[k]] = (o[s[k]] || 0) + 1), o), {});
const ratio = arr => { const sv = arr.filter(s => s.service !== "general"), n = sv.length || 1, c = count(sv, "service");
  return `nail ${c.nail || 0} (${Math.round(100 * (c.nail || 0) / n)}%) · facial ${c.facial || 0} (${Math.round(100 * (c.facial || 0) / n)}%) · ムダ毛ケア ${c.mudage || 0} (${Math.round(100 * (c.mudage || 0) / n)}%) – trên ${sv.length} story có dịch vụ; chung ${arr.length - sv.length}`; };
console.log("Story:", S.length, "· ngày:", new Set(S.map(s => s.date)).size, "· ảnh:", S.filter(s => existsSync(join(ROOT, s.image))).length);
console.log("Theo ngôn ngữ:", count(S, "audience"));
console.log("Theo loại:", count(S, "type"));
console.log("Theo dịch vụ:", count(S, "service"));
console.log("Tỷ lệ dịch vụ (mục tiêu 60/25/15):", ratio(S));
for (const a of Object.keys(AUD)) console.log(`  ${a}:`, ratio(S.filter(s => s.audience === a)));
console.log("Nhắc ưu đãi theo tuần:", Object.fromEntries(Object.entries(offers).map(([k, v]) => [k, v.length])));
warns.forEach(w => console.log("CẢNH BÁO  " + w));
errs.forEach(e => console.log("LỖI      " + e));
console.log(errs.length ? `\n${errs.length} lỗi` : "\nKhông có lỗi.");
process.exit(errs.length ? 1 : 0);
