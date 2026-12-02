// An toàn: không đưa thông tin cá nhân / sức khỏe vào AI, chặn từ cấm, kiểm câu trả lời của AI.
import { analyze, hasAny, hasPictograph, stripPictographs } from "./text.js";
import { allowedPrices, allowedTimes } from "./kb.js";
import { langIssues } from "./lang-guard.js";

// Số điện thoại (Nhật 0X0-XXXX-XXXX, quốc tế +81/+84/+63…), email, giới thiệu tên, ngày sinh.
// Không coi ngày giờ "2026-12-12 15:00" là số điện thoại: số phải bắt đầu bằng 0 (10–11 số) hoặc có dấu +.
function hasPhone(t) {
  for (const m of t.matchAll(/(\+?)(\d[\d\s\-()]{7,16}\d)/g)) {
    const digits = m[2].replace(/\D/g, "");
    if (m[1] === "+" && digits.length >= 9 && digits.length <= 15) return true;
    if (digits.startsWith("0") && digits.length >= 10 && digits.length <= 11) return true;
  }
  return false;
}
const EMAIL = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i;
const NAME_INTRO = [
  "名前は", "と申します", "といいます", "と言います", "生年月日", "誕生日は",
  "ten toi la", "ten em la", "ten minh la", "toi ten", "em ten", "ngay sinh",
  "my name is", "i am called", "date of birth", "my birthday",
  "ako si", "pangalan ko", "ang pangalan ko", "kaarawan ko",
  // Thẻ, ngân hàng, địa chỉ nhà (góp ý ChatGPT 1/12)
  "カード番号", "口座番号", "銀行口座", "暗証番号", "私の住所", "自宅の住所", "自宅は",
  "so the", "so tai khoan", "tai khoan ngan hang", "dia chi nha", "nha minh o", "nha em o", "nha toi o",
  "card number", "account number", "bank account", "my address", "home address", "pin code",
  "numero ng card", "account ko", "address ko", "bahay ko",
];
// Số thẻ (13–19 chữ số, có thể có dấu cách/gạch) và mã bưu chính Nhật (123-4567)
const CARD = /(?:\d[ -]?){13,19}/;
const POSTAL = /(?:^|[^\d-])\d{3}-\d{4}(?![\d-])/;
const HEALTH = [
  "アレルギー", "アトピー", "妊娠", "妊婦", "授乳", "病気", "皮膚炎", "薬", "持病", "通院", "治療中", "敏感肌", "肌荒れ", "ニキビ", "にきび", "傷", "怪我", "炎症", "かぶれ", "水虫", "巻き爪", "糖尿", "腫れ", "かゆみ", "痛み", "湿疹", "カビ", "グリーンネイル",
  "出血", "血が", "膿",
  "di ung", "mang thai", "co bau", "benh", "thuoc", "viem da", "da nhay cam", "mun", "vet thuong", "nam mong", "sung", "ngua", "dau nhuc", "cho con bu", "chay mau",
  "allergy", "allergic", "allergies", "pregnant", "pregnancy", "breastfeeding", "disease", "medication", "medicine", "eczema", "dermatitis", "sensitive skin", "acne", "rash", "wound", "infection", "fungus", "fungal", "diabetes", "itchy", "swollen", "bleeding",
  "buntis", "sakit", "gamot", "pantal", "impeksyon", "allergy po", "makati", "namamaga", "sugat", "dumudugo",
];

/**
 * @returns {null | "pii" | "health"}
 */
export function sensitiveKind(text) {
  const t = String(text ?? "").normalize("NFKC");
  if (EMAIL.test(t)) return "pii";
  if (hasPhone(t)) return "pii";
  if (CARD.test(t)) return "pii";
  if (POSTAL.test(t)) return "pii";
  const a = analyze(t);
  if (hasAny(a, NAME_INTRO)) return "pii";
  if (hasAny(a, HEALTH)) return "health";
  return null;
}

// Từ cấm (薬機法・景品表示法・あん摩マッサージ指圧師法 + chỉ thị giám đốc). Câu trả lời ra khách không được chứa.
export const FORBIDDEN = [
  "治療", "治す", "治る", "改善", "医療効果", "マッサージ", "美白", "小顔", "アンチエイジング", "若返", "肩こり解消", "発毛", "デトックス", "必ず", "No.1", "ナンバーワン", "永久", "エステ", "完治", "効果抜群", "最安",
  // Giám đốc 3/12: 脱毛 / triệt lông / hair removal dùng lại được (tên menu vẫn ムダ毛ケア); vẫn cấm 永久脱毛 (= "永久") và câu hứa
  // không mọc lại – chỉ dạng khẳng định, để câu miễn trừ của menu ("毛が生えなくなることをお約束するものではありません",
  // "không cam kết lông sẽ không mọc lại") vẫn qua
  "生えなくなります", "生えてこなくなります", "二度と生えない", "二度と生えません", "không bao giờ mọc lại", "không mọc lại nữa", "hết mọc lông",
  "never grow back", "won't grow back", "no regrowth", "hindi na kailanman tutubo",
  "điều trị", "chữa", "trị mụn", "trắng da", "làm trắng", "massage", "mát xa", "vĩnh viễn", "cam kết hiệu quả", "chắc chắn hết", "số 1",
  "treatment for", "cure", "cures", "whitening", "anti-aging", "anti-ageing", "permanent", "guaranteed", "guarantee", "massage", "number one", "detox",
  "gamutin", "garantisado", "pampaputi", "permanente",
  // Câu hứa hiệu quả AI có thể tự sinh (góp ý ChatGPT 1/12) – chặn ở câu trả lời AI
  "美肌", "医学的", "効果があります", "効果が期待", "治ります", "アレルギーでも", "ニキビが", "シミが", "シワが", "肌質を",
  "hết mụn", "trị nám", "da đẹp lên", "hiệu quả ngay",
  "medically", "heals", "clears acne", "safe for allergies",
];
// Ngoại lệ: câu bắt buộc "医療行為は行っておりません" chứa 医療 → chỉ chặn "医療効果"; "no medical treatment" được phép.

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const FORBIDDEN_RE = FORBIDDEN.map((w) =>
  /^[a-z0-9 .\-]+$/i.test(w) ? [w, new RegExp(`(^|[^a-z])${esc(w)}($|[^a-z])`, "i")] : [w, new RegExp(esc(w), "i")]
);

export function findForbidden(text) {
  const s = String(text);
  return FORBIDDEN_RE.filter(([, re]) => re.test(s)).map(([w]) => w);
}

const ALLOWED_HOSTS = ["yumebeautyspa.com", "www.google.com", "maps.google.com", "goo.gl", "line.me"];

/** Trích các số tiền trong câu (¥5,500 / 5,500円 / 5500 yen / 5.500 yên). */
export function extractAmounts(text) {
  const out = [];
  const re = /¥\s?([\d][\d,.]*)|([\d][\d,.]*)\s?(?:円|yen|jpy|yên)/gi;
  let m;
  while ((m = re.exec(text))) {
    const s = (m[1] || m[2]).replace(/[.,](?=\d{3}\b)/g, "").replace(/[.,]$/, "");
    const n = Number(s);
    if (Number.isFinite(n)) out.push(n);
  }
  return out;
}

const PRICES = allowedPrices();
const TIMES = allowedTimes();

/**
 * Kiểm câu trả lời AI trước khi gửi khách. Sai bất kỳ điều nào → không gửi, dùng câu trả lời dự phòng.
 * @returns {{ok: boolean, text: string, reasons: string[]}}
 */
export function validateAiReply(reply, lang) {
  const reasons = [];
  let text = String(reply ?? "").trim();
  if (hasPictograph(text)) text = stripPictographs(text);
  if (!text) reasons.push("empty");
  if (text.length > 900) reasons.push("too_long");
  if (/\[\[(UNKNOWN|HANDOFF)\]\]/.test(text)) reasons.push("marker");
  const bad = findForbidden(text);
  if (bad.length) reasons.push("forbidden:" + bad.join(","));
  for (const n of extractAmounts(text)) if (!PRICES.has(n)) reasons.push("price:" + n);
  for (const tm of text.match(/\b([01]?\d|2[0-3]):[0-5]\d\b/g) || []) {
    const norm = tm.padStart(5, "0");
    if (!TIMES.has(norm)) reasons.push("time:" + norm);
  }
  for (const u of text.match(/https?:\/\/[^\s)）」]+/g) || []) {
    try {
      const host = new URL(u).hostname;
      if (!ALLOWED_HOSTS.includes(host)) reasons.push("url:" + host);
    } catch {
      reasons.push("url:invalid");
    }
  }
  // Đúng MỘT ngôn ngữ = ngôn ngữ của khách (giám đốc 2/12): sai ngôn ngữ hoặc có câu bằng tiếng khác → không gửi, bot dùng
  // câu dự phòng đúng ngôn ngữ. Chỉ cho phép tên dịch vụ / địa chỉ tiếng Nhật như trong menu (xem lang-guard.js).
  for (const r of langIssues(text, lang)) reasons.push(r === "lang" ? "lang" : `lang_${r}`);
  return { ok: reasons.length === 0, text, reasons };
}
