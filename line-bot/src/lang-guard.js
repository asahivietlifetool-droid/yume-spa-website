// Một câu trả lời chỉ dùng MỘT ngôn ngữ (giám đốc 2/12: "khách nhắn bằng tiếng nước nào chỉ được phép trả lời bằng tiếng nước đó").
// Dùng cho: câu AI viết (safety.validateAiReply – sai thì không gửi, dùng câu dự phòng đúng ngôn ngữ) và test mọi câu FAQ cố định.
// Ngoại lệ được phép: tên dịch vụ / nhóm / địa chỉ / ga tiếng Nhật đúng như trong menu và facts.js (khách đối chiếu với menu, bảng hiệu),
// tên riêng (Yume Beauty Spa & Nail, PayPay, LINE, Google Maps…), mã dịch vụ (A1-1), giá, giờ, link.
import { KB } from "./kb-data.js";
import { FACTS } from "./facts.js";
import { clearLang, scoreLanguages } from "./lang.js";

const JA_RUN = /[぀-ヿ一-龯々〆〜]+/g;
const sentences = (t) => t.replace(/[。！？!?]|\.(?=\s|$)/g, "\n").split("\n");
const VI_MARK = /[ăâđêôơưạảãắằặẳẵấầậẩẫẹẻẽếềệểễịỉĩọỏõốồộổỗớờợởỡụủũứừựửữỳýỵỷỹ]/i;
// Tên riêng / chữ trung tính: bỏ ra trước khi đoán ngôn ngữ từng câu
const NEUTRAL = [
  /https?:\/\/\S+/g,
  /Yume Beauty Spa & Nail/gi,
  /Googleマップ|Google Maps|PayPay|Instagram|Anthropic|Square|LINE|WEB予約|WEB|Yume/g,
  /Lumière|décolleté|Privé/gi, // tên liệu trình (chữ Pháp trong bản tiếng Anh của menu)
  /\b[A-D]\d?-\d+\b/g, // mã dịch vụ
  /¥\s?[\d,]+〜?/g,
  /\d+/g,
];

let ALLOWED = null;
/**
 * Mọi chuỗi tiếng Nhật được phép xuất hiện trong câu ngôn ngữ khác: tên trong menu, địa chỉ, ga, và chữ Nhật mà chính
 * menu-data.js / facts.js đã chèn vào bản vi/en (vd. "cửa Đông (東口)", "Luật 特定商取引法").
 */
function allowedJa() {
  if (ALLOWED) return ALLOWED;
  const out = [];
  const add = (o) => {
    if (!o || typeof o !== "object") return;
    if (typeof o.ja === "string") out.push(o.ja);
    for (const k of ["vi", "en"]) if (typeof o[k] === "string") out.push(...(o[k].normalize("NFKC").match(JA_RUN) || []));
  };
  KB.cats.forEach((c) => (add(c.t), add(c.note)));
  KB.items.forEach((i) => (add(i.n), add(i.d)));
  KB.sets.forEach((s) => (add(s.n), add(s.d)));
  KB.opening.items.forEach((o) => add(o.n));
  add(KB.opening.t);
  add(KB.opening.cond);
  add(KB.setsTitle);
  for (const v of Object.values(FACTS)) add(v);
  return (ALLOWED = out.map((s) => s.normalize("NFKC")).join("\n"));
}

let EN_NAMES = null;
/** Tên dịch vụ / nhóm tiếng Anh (câu Tagalog giữ tên tiếng Anh như salon ở Philippines) – dài trước để thay trọn tên. */
function englishNames() {
  if (EN_NAMES) return EN_NAMES;
  const out = new Set();
  const add = (o) => typeof o?.en === "string" && out.add(o.en.normalize("NFKC"));
  KB.cats.forEach((c) => add(c.t));
  KB.items.forEach((i) => add(i.n));
  KB.sets.forEach((s) => add(s.n));
  KB.opening.items.forEach((o) => add(o.n));
  add(KB.opening.t);
  add(KB.setsTitle);
  return (EN_NAMES = [...out].sort((a, b) => b.length - a.length));
}

/**
 * Các lỗi ngôn ngữ của câu trả lời so với ngôn ngữ đích.
 * @returns {string[]} [] = đạt; "lang" = không phải ngôn ngữ đích; "mix:<x>" = có câu / đoạn bằng ngôn ngữ x
 */
export function langIssues(text, lang) {
  let t = String(text ?? "").normalize("NFKC");
  if (lang === "tl") for (const n of englishNames()) t = t.split(n).join(" ");
  for (const re of NEUTRAL) t = t.replace(re, " ");
  const issues = new Set();
  if (lang === "ja" && !/[぀-ヿ]/.test(t)) issues.add("lang");
  if (lang === "vi" && !VI_MARK.test(t)) issues.add("lang");
  if (lang !== "ja") {
    // Chữ Nhật chỉ được là tên trong menu / địa chỉ; còn lại quá 2 ký tự (vd. cả câu tiếng Nhật) = trộn
    const ok = allowedJa();
    let n = 0;
    t = t.replace(JA_RUN, (run) => {
      if (ok.includes(run)) return " ";
      n += run.length;
      return run;
    });
    if (n > 2) issues.add("mix:ja");
  }
  // Từng câu / từng dòng: câu nào rõ ràng là ngôn ngữ khác → trộn
  for (const s of sentences(t)) {
    const c = clearLang(s);
    if (c && c !== lang) issues.add(`mix:${c}`);
  }
  // Câu ngắn (≥ 3 từ Latin) không có dấu hiệu nào của ngôn ngữ đích (chữ Nhật / dấu tiếng Việt / từ Tagalog) mà có từ
  // tiếng Anh / Tagalog → trộn ("We also speak English." sau câu tiếng Việt, "Thank you!" sau câu tiếng Nhật).
  // Tên dịch vụ tiếng Anh trong menu (French, Premium…) không tính.
  if (lang !== "en") {
    let u = t;
    if (lang !== "tl") for (const n of englishNames()) u = u.split(n).join(" ");
    for (const s of sentences(u)) {
      if ((s.match(/[a-zà-ỹđ']{2,}/gi) || []).length < 3) continue;
      const sc = scoreLanguages(s);
      const marked = lang === "ja" ? /[぀-ヿ一-龯]/.test(s) : lang === "vi" ? VI_MARK.test(s) : sc.tl > 0;
      if (marked) continue;
      const other = VI_MARK.test(s) ? "vi" : sc.tl > sc.en ? "tl" : "en";
      if (lang === "ja" || sc.en >= 1.5 || sc.tl >= 2) issues.add(`mix:${other}`);
    }
  }
  return [...issues];
}
