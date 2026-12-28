// Nút / câu cố định của giai đoạn A (docs/line/tra-loi-tu-dong.json → consult-data.js):
// khách bấm chọn ngôn ngữ, menu tư vấn, tư vấn móng, tư vấn da mặt. So khớp NGUYÊN câu (không đoán).
import { CONSULT } from "./consult-data.js";
import { analyze } from "./text.js";
import { matchModelExact } from "./campaign.js";

const flat = (s) => analyze(s).flat.trim();

const MAP = new Map();
for (const kind of CONSULT.kinds) {
  for (const lang of CONSULT.langs) {
    for (const k of CONSULT[kind][lang].keywords) MAP.set(flat(k), { kind, lang });
  }
}

/**
 * Câu khách gửi đúng bằng chữ của một nút → { kind: "lang"|"menu"|"nail"|"skin", lang } (lang = ngôn ngữ của nút).
 * Đúng nguyên một từ khóa làm mẫu nail (chỉ trong hạn, `now` = ms) → { kind: "model", lang } (src/campaign.js).
 */
export function matchButton(text, now) {
  return MAP.get(flat(text)) || matchModelExact(text, now) || null;
}

export const BUTTON_INTENT = { lang: "langPick", menu: "consult", nail: "consultNail", skin: "consultFacial", model: "model", modelPaused: "modelPaused" };
// Làm mẫu nail → nhân viên phụ trách móng
export const TOPIC_OF_INTENT = { consultNail: "nail", consultFacial: "skin", model: "nail" };
export const TOPICS = ["nail", "skin"];

/** Bong bóng chữ nguyên văn của một mục, theo ngôn ngữ khách. */
export function bubbles(kind, lang) {
  return (CONSULT[kind][lang] || CONSULT[kind].ja).bubbles;
}

/** Chữ nút (từ khóa đầu tiên của mục) – dùng làm nhãn nút trả lời nhanh để khớp với giai đoạn A. */
export function buttonLabel(kind, lang) {
  return (CONSULT[kind][lang] || CONSULT[kind].ja).keywords[0];
}

/** Mọi chữ nút đã chuẩn hóa (không dùng để đoán ngôn ngữ khách). Không gồm từ khóa làm mẫu: sau hạn chúng là câu thường. */
export const BUTTON_FLATS = new Set(MAP.keys());
