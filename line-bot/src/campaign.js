// 期間限定 ネイルモデル募集 (giám đốc 18/12/2026; menu-data.js cat "model", mã A10 – KHÔNG nằm trong kho giá thường).
// Câu trả lời = NGUYÊN VĂN 2 bong bóng giai đoạn A (docs/line/tra-loi-tu-dong.json → consult-data.js › model).
// Hạn = period trong menu-data.js (→ kb-data.js › campaigns), MỘT chỗ duy nhất: còn hiệu lực khi ngày giờ Nhật (JST)
// ≤ ngày cuối, giống trang web (tools/model-campaign.mjs của website tự ẩn khi ngày JST > ngày cuối). Không xét ngày đầu:
// tin tuyển mẫu đã đăng từ 18/12, câu trả lời tự ghi 対象施術期間. Sau ngày cuối bot cư xử như trước (không nhắc làm mẫu).
//
// Cách khớp:
//  1) Khách gửi ĐÚNG NGUYÊN một từ khóa JSON (như từ khóa của LINE OA Manager) → trả lời bằng ngôn ngữ của từ khóa đó
//     (bot.js coi như chữ nút). Tiếng Việt GIỮ dấu khi so: "Mẫu nail" ≠ "Màu nail", "Làm mẫu" ≠ "làm màu".
//  2) Câu dài khách tự gõ: chỉ tìm các từ khóa dài, rõ nghĩa (bỏ EXACT_ONLY) + mã A10 (A10-1…) → trả lời bằng ngôn ngữ của câu.
import { KB } from "./kb-data.js";
import { CONSULT } from "./consult-data.js";
import { hiraToKata, matchOne } from "./text.js";

const CAMPAIGN = (KB.campaigns || []).find((c) => c.id === "model") || null;
const DATA = CONSULT.model || null;
const LANGS = ["ja", "vi", "en", "tl"];

/** [ngày đầu, ngày cuối] (YYYY-MM-DD, giờ Nhật) đọc từ menu-data.js; null nếu đã gỡ mục. */
export const MODEL_PERIOD = CAMPAIGN?.period || null;

/** [ngày đầu, ngày cuối] tạm ngưng nhận (menu-data.js pause; giám đốc 28/12/2026); null nếu không có. */
export const MODEL_PAUSE = CAMPAIGN?.pause || null;

/** Ngày theo giờ Nhật (YYYY-MM-DD) của mốc thời gian ms. */
export const jstDate = (ms) => new Date(ms + 9 * 3600_000).toISOString().slice(0, 10);

/** Đợt làm mẫu còn hiệu lực lúc `now` (ms): có dữ liệu (menu-data.js + JSON) và ngày giờ Nhật ≤ ngày cuối. */
export function modelActive(now = Date.now()) {
  if (!DATA || !MODEL_PERIOD) return false;
  return jstDate(Number.isFinite(now) ? now : Date.now()) <= MODEL_PERIOD[1] && !modelPaused(now);
}

/** Đang trong khoảng tạm ngưng nhận (vẫn còn hạn): bot báo tạm ngưng và ngày nhận lại, không mời, không chuyển nhân viên. */
export function modelPaused(now = Date.now()) {
  if (!DATA || !MODEL_PERIOD || !MODEL_PAUSE) return false;
  const d = jstDate(Number.isFinite(now) ? now : Date.now());
  return d >= MODEL_PAUSE[0] && d <= MODEL_PAUSE[1] && d <= MODEL_PERIOD[1];
}

/** Ngày nhận lại (YYYY-MM-DD) = hôm sau ngày cuối của khoảng tạm ngưng. */
export const modelResumeDay = () => MODEL_PAUSE && new Date(Date.parse(`${MODEL_PAUSE[1]}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);

// Chuẩn hóa để so NGUYÊN câu: NFKC, chữ thường, hiragana → katakana, bỏ dấu câu; GIỮ dấu tiếng Việt.
const keyOf = (s) =>
  hiraToKata(String(s ?? "").normalize("NFKC").toLowerCase())
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{N}¥]+/gu, " ")
    .trim();

// Từ khóa JSON chỉ dùng khi khách gửi ĐÚNG NGUYÊN chữ đó, không tìm trong câu dài, vì dễ hiểu nhầm câu hỏi khác:
//  モデル     – nằm trong モデルナ (vắc-xin), "モデルさんみたいな爪にしたい" (hỏi kiểu móng), "脱毛機のモデル"…
//  Model      – "What model is your machine?", "IPL model"…
//  Mag-model  – ngắn, không có chữ nail
//  Làm mẫu    – "làm mẫu này bao nhiêu" = làm theo kiểu móng này
//  Mẫu nail   – "cho em xem mẫu nail" = xem kiểu móng
const EXACT_ONLY = new Set(["モデル", "Model", "Mag-model", "Làm mẫu", "Mẫu nail"].map(keyOf));

const EXACT = new Map();
const FREE_KANA = []; // tiếng Nhật: tìm trên dạng katakana (matchOne)
const FREE_ASCII = []; // Latin không dấu (en/tl): tìm nguyên từ trên dạng flat (matchOne)
const FREE_MARKED = []; // tiếng Việt có dấu: tìm nguyên cụm, GIỮ dấu
if (DATA) {
  for (const lang of LANGS) {
    for (const k of DATA[lang]?.keywords || []) {
      const key = keyOf(k);
      if (!EXACT.has(key)) EXACT.set(key, lang);
      if (EXACT_ONLY.has(key)) continue;
      if (/[぀-ヿ一-龯]/.test(k)) FREE_KANA.push(k);
      else if (/^[\x20-\x7e]+$/.test(k)) FREE_ASCII.push(k);
      else FREE_MARKED.push(` ${key} `);
    }
  }
}
// Mã trên trang menu/ của web (A10-1 … A10-5)
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const CODE_RE = CAMPAIGN?.no ? new RegExp(`(?:^|[^a-z0-9])${esc(CAMPAIGN.no.toLowerCase())}(?![0-9])`) : null;

/** Khách gửi đúng nguyên một từ khóa làm mẫu (trong hạn) → { kind: "model" | "modelPaused", lang } (lang = ngôn ngữ của từ khóa). */
export function matchModelExact(text, now) {
  const kind = modelActive(now) ? "model" : modelPaused(now) ? "modelPaused" : null;
  if (!kind) return null;
  const lang = EXACT.get(keyOf(text));
  return lang ? { kind, lang } : null;
}

/** Câu khách (analyze()) có hỏi về làm mẫu không – chỉ từ khóa dài/rõ nghĩa và mã A10. Không xét hạn (xem modelActive). */
export function modelAsked(a) {
  if (!DATA) return false;
  if (EXACT.has(keyOf(a.input))) return true;
  if (FREE_KANA.some((k) => matchOne(a, k)) || FREE_ASCII.some((k) => matchOne(a, k))) return true;
  const marked = ` ${keyOf(a.input)} `;
  if (FREE_MARKED.some((k) => marked.includes(k))) return true;
  return !!CODE_RE && CODE_RE.test(a.raw);
}

/** 2 bong bóng nguyên văn theo ngôn ngữ khách ([] nếu JSON không còn mục làm mẫu). */
export function modelBubbles(lang) {
  if (!DATA) return [];
  return (DATA[lang] || DATA.ja).bubbles;
}

/** Dòng làm mẫu trong câu chào tiếng Nhật (JSON greeting), chỉ khi còn hạn; không thì null. */
export function modelGreetingLine(lang, now) {
  if (lang !== "ja" || !modelActive(now) || !CONSULT.modelGreeting?.ja) return null;
  // Câu chào của bot không gạch đầu dòng → bỏ "・" đầu dòng, kết thúc bằng "。"
  const s = CONSULT.modelGreeting.ja.replace(/^[・\-\s]+/, "").trim();
  return /[。．.]$/.test(s) ? s : `${s}。`;
}
