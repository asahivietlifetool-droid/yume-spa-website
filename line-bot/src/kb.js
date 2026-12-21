// Truy vấn dữ liệu menu (KB sinh từ menu-data.js) + tính giờ nhận khách cuối.
import { KB } from "./kb-data.js";
import { FACTS } from "./facts.js";

const BY_ID = new Map(KB.items.map((it) => [it.id, it]));
for (const s of KB.sets) BY_ID.set(s.id, s);

export function item(id) {
  const it = BY_ID.get(id);
  if (!it) throw new Error(`Không có dịch vụ ${id} trong kb-data.js`);
  return it;
}
export const hasItem = (id) => BY_ID.has(id);
// Mã dịch vụ trên web/LINE (A1-1, C1-6…, D-2 = combo) → id trong kb-data.js
const BY_CODE = new Map(KB.items.filter((it) => it.code).map((it) => [it.code, it.id]));
KB.sets.forEach((s, i) => BY_CODE.set(`D-${i + 1}`, s.id));
export const idByCode = (code) => BY_CODE.get(String(code).toUpperCase()) || null;
export const itemsOf = (cat) => KB.items.filter((it) => it.cat === cat);
export const cat = (id) => KB.cats.find((c) => c.id === id);

const L3 = (lang) => (lang === "tl" ? "en" : lang);
export const nameOf = (it, lang) => it.n[L3(lang)] || it.n.en;
export const catName = (id, lang) => cat(id).t[L3(lang)];
export const catNote = (id, lang) => (cat(id).note ? cat(id).note[L3(lang)] : "");

export function yen(n) {
  return "¥" + Number(n).toLocaleString("en-US");
}

export function priceText(it, lang) {
  if (it.soon) return { ja: "準備中", vi: "đang chuẩn bị", en: "coming soon", tl: "inihahanda pa" }[lang];
  if (it.free) return { ja: "無料", vi: "miễn phí", en: "free", tl: "libre" }[lang];
  if (it.ask) return { ja: "店頭でご案内", vi: "tư vấn tại tiệm", en: "ask at the salon", tl: "itanong sa salon" }[lang];
  const p = yen(it.price);
  if (!it.from) return p;
  return { ja: `${p}〜`, vi: `từ ${p}`, en: `from ${p}`, tl: `mula ${p}` }[lang];
}

export function durText(min, lang) {
  if (!min) return "";
  return { ja: `約${min}分`, vi: `khoảng ${min} phút`, en: `about ${min} min`, tl: `mga ${min} minuto` }[lang];
}

const toMin = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
const toHHMM = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/**
 * Giờ bắt đầu muộn nhất (mốc tham khảo) cho dịch vụ dài `min` phút:
 * dịch vụ + phút dọn phải xong trước scheduleEnd, làm tròn xuống theo khung slotMin, không muộn hơn lastOrder.
 * Ví dụ: 60 phút → 20:30, 120 phút → 19:30, 150 phút → 19:00 (khớp kiểm thử Square 27/11).
 */
export function lastStart(min) {
  const cap = toMin(FACTS.lastOrder);
  if (!min) return FACTS.lastOrder;
  const latest = toMin(FACTS.scheduleEnd) - FACTS.cleanupMin - min;
  const slotted = Math.floor(latest / FACTS.slotMin) * FACTS.slotMin;
  return toHHMM(Math.min(cap, slotted));
}

/** Mọi mức giá có trong dữ liệu (dùng để kiểm câu trả lời của AI không tự bịa giá). */
export function allowedPrices() {
  const base = new Set();
  for (const it of KB.items) for (const p of [it.price, it.five, it.six]) if (p) base.add(p);
  for (const s of KB.sets) if (s.price) base.add(s.price);
  for (const o of KB.opening.items) base.add(o.price);
  base.add(500); // 先着50名様 500円引き (menu-data.js › opening.cond)
  // Số tiền ghi trong mô tả món / ghi chú nhóm của menu-data.js (vd. vé nhiều lần「1回あたり¥1,375」) cũng là giá thật.
  const yenIn = (s) => [...String(s || "").matchAll(/¥\s?(\d[\d,]*)/g)].map((m) => Number(m[1].replace(/,/g, "")));
  for (const it of KB.items) for (const t of Object.values(it.d || {})) for (const n of yenIn(t)) base.add(n);
  for (const c of KB.cats) for (const t of Object.values(c.note || {})) for (const n of yenIn(t)) base.add(n);
  const list = [...base];
  const all = new Set(list);
  for (let i = 0; i < list.length; i++) for (let j = i; j < list.length; j++) all.add(list[i] + list[j]);
  return all;
}

/** Mọi mốc giờ hợp lệ (mở/đóng cửa, nhận khách cuối theo từng thời lượng). */
export function allowedTimes() {
  const s = new Set([FACTS.open, FACTS.close, FACTS.lastOrder, FACTS.scheduleEnd]);
  for (const it of KB.items) if (it.min) s.add(lastStart(it.min));
  return s;
}

// Nhóm có lưu ý trùng nhóm khác → câu ngắn cho lời dặn AI (rẻ token); khách vẫn nhận toàn văn từ menu-data.js.
const AI_NOTE = {
  facial: "Times are approximate; first visits add counselling time. 5-visit courses: 12% off, valid 6 months, not payable by PayPay, other QR payments or e-money. For repeat 120-min visits see B3. Red, swollen, sore acne: see a dermatologist first. Not medical; results vary.",
  special: "First visits start with a free scope skin check. Last booking for the 150-min course is 19:00. Coming regularly: B3 Privé, 12% off. No medical devices. Red, swollen, sore acne: see a dermatologist first. Not medical; results vary.",
  light: "For women. Not medical; makes hair less noticeable, results vary. Areas include both sides; first visits take about 15 min longer. Shave at home the day before. No brows or eye area. Not during pregnancy or breastfeeding. VIO: ages 16+, not during periods. Under 18: parent's consent form. 6-visit course: 12% off, valid 12 months. Over ¥50,000: written contract, cash or bank transfer.",
  kids: "Girls aged 7 to 14 only. A parent must come every time and sign a consent form. No face, underarms or VIO. 6-visit course: 12% off. Not medical; results vary.",
  program: "Holder only, once a day. Pay 35% when signing and 65% after the 3rd visit, cash or bank transfer only. Written contract with cooling-off. Not medical; results vary.",
  mens: "Same conditions as B1.",
  menlight: "Same conditions as C1. Beard and face are done by female staff; other areas by male staff, booking in advance required. Men's VIO and full body are not offered.",
};

/**
 * Bản tóm tắt dữ liệu cho AI – gọn (tên Nhật + Anh, giá, phút) để rẻ token; cố định giữa các lần gọi → cache được.
 * Giờ nhận cuối không ghi từng dòng (AI có quy tắc + ví dụ trong lời dặn).
 */
export function kbText() {
  const lines = [];
  for (const c of KB.cats) {
    // mã mục (A1, C1…): khách gửi mã dịch vụ <mục>-<thứ tự> (C1-6 = món thứ 6 của C1); mã khớp hẳn được intents.js tra trước khi hỏi AI
    const note = AI_NOTE[c.id] ?? c.note?.en;
    lines.push(`\n## ${c.no ? c.no + " " : ""}${c.t.ja} / ${c.t.en}${note ? ` (${note})` : ""}`);
    for (const it of itemsOf(c.id)) {
      const price = it.soon ? "not available yet" : it.free ? "free" : it.ask ? "price at salon" : `${yen(it.price)}${it.from ? "+" : ""}`;
      const dur = it.min ? ` ${it.min}min` : "";
      const desc = it.d && !it.ask && !/if booked separately/.test(it.d.en) ? ` (${it.d.en})` : ""; // liệu trình giá tại quán: bỏ mô tả cho gọn lời dặn
      lines.push(`- ${it.n.ja} / ${it.n.en}${desc}: ${price}${dur}`);
    }
  }
  lines.push(`\n## ${KB.setsTitle.en}`);
  for (const s of KB.sets) lines.push(`- ${s.n.en} (${s.d.en}): ${s.ask ? "price explained at the salon" : yen(s.price)}`);
  lines.push(`\n## ${KB.opening.t.en}`);
  for (const o of KB.opening.items) lines.push(`- ${o.n.ja} / ${o.n.en}: ${yen(o.price)}`);
  lines.push(`Conditions: ${KB.opening.cond.en}`);
  lines.push(`("+" = starting price; final price confirmed before the service.)`);
  return lines.join("\n");
}
