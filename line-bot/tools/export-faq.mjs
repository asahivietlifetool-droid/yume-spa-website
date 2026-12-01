// Giai đoạn A (chưa có Worker): xuất câu trả lời tự động 4 ngôn ngữ để dán vào LINE Official Account Manager
// (応答メッセージ – キーワード応答 và あいさつメッセージ). Cùng nguồn chữ với bot giai đoạn B → không lệch nhau.
//   node tools/export-faq.mjs  → docs/GIAI-DOAN-A-tra-loi-tu-dong.md
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { A } from "../src/answers.js";
import { FACTS } from "../src/facts.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(HERE, "../docs/GIAI-DOAN-A-tra-loi-tu-dong.md");
const LANGS = ["ja", "vi", "en", "tl"];
const NOW = Date.parse("2026-12-02T03:00:00Z"); // trước 12/12 – sau 12/12 và 19/12 chạy lại lệnh để cập nhật câu "đón khách từ…"
const LIMIT = 500; // giới hạn chữ mỗi bong bóng trong LINE Official Account Manager

const PHASE_A = {
  staff: {
    ja: `スタッフが順番にご返信いたします（営業時間 ${FACTS.open}〜${FACTS.close}）。ご用件をこのままお送りください。デザインの画像もお送りいただけます。お急ぎの場合はお電話（${FACTS.phone}）でご連絡ください。`,
    vi: `Nhân viên sẽ trả lời lần lượt trong giờ mở cửa (${FACTS.open}–${FACTS.close}). Bạn cứ nhắn nội dung cần hỏi ở đây, gửi kèm ảnh mẫu cũng được. Nếu gấp, bạn gọi ${FACTS.phone} nhé.`,
    en: `Our staff will reply in order during opening hours (${FACTS.open}–${FACTS.close}). Please send your question here; you can also send pictures of designs. If it's urgent, call ${FACTS.phone}.`,
    tl: `Sasagot ang aming staff ayon sa pagkakasunod-sunod sa oras ng salon (${FACTS.open}–${FACTS.close}). I-send lang po dito ang inyong tanong; puwede rin kayong magpadala ng larawan ng design. Kung urgent, tumawag sa ${FACTS.phone}.`,
  },
  consult: {
    ja: `ネイル・フェイシャルのご相談ですね。ご希望のデザイン、いまジェルが付いているか（当店・他店）、長さ出しのご希望などをこのままお送りください。画像もお送りいただけます。スタッフが順番にご返信いたします。\n肌の状態についてのご相談は、施術前にスタッフが伺います。当店はリラクゼーションと美容を目的としたサロンです。医療行為は行っておりません。`,
    vi: `Tư vấn nail và chăm sóc da mặt: bạn nhắn mẫu muốn làm, móng hiện có gel không (làm tại Yume hay tiệm khác), có muốn nối móng không... gửi kèm ảnh cũng được. Nhân viên sẽ trả lời lần lượt.\nVề tình trạng da, nhân viên sẽ hỏi trước khi làm. Yume Beauty Spa & Nail là salon thư giãn và làm đẹp, không thực hiện các hoạt động y tế.`,
    en: `Nail and facial advice: tell us the design you'd like, whether you have gel on now (from Yume or another salon), whether you want extensions, and so on. You can send pictures too. Our staff will reply in order.\nWe will ask about your skin before any facial. Yume Beauty Spa & Nail is a relaxation and beauty salon. We do not provide medical treatment.`,
    tl: `Tungkol sa nails at facial: sabihin po ang gusto ninyong design, kung may gel pa kayo ngayon (galing Yume o ibang salon), kung gusto ninyo ng extension, at iba pa. Puwede rin kayong magpadala ng larawan. Sasagot ang staff ayon sa pagkakasunod-sunod.\nTatanungin po namin ang tungkol sa inyong balat bago ang facial. Ang Yume Beauty Spa & Nail ay salon para sa relaxation at kagandahan. Hindi kami nagbibigay ng medikal na serbisyo.`,
  },
  greeting: {
    ja: `友だち追加ありがとうございます。Yume Beauty Spa & Nail（竹ノ塚駅東口 徒歩1分）です。\n下のメニューから、メニュー・料金、WEB予約、アクセス、営業時間をご覧いただけます。ご相談はこのトークにお送りください。スタッフが順番にご返信いたします。\nお名前・お電話番号などの個人情報は、必要な場合のみお送りください。`,
    vi: `Cảm ơn bạn đã kết bạn với Yume Beauty Spa & Nail (1 phút đi bộ từ cửa Đông ga Takenotsuka).\nBạn xem bảng giá, đặt lịch online, địa chỉ và giờ mở cửa bằng menu bên dưới. Cần tư vấn, bạn cứ nhắn ở đây, nhân viên sẽ trả lời lần lượt. Chủ tiệm là người Nhật, có nhân viên người Việt hỗ trợ.`,
    en: `Thank you for adding Yume Beauty Spa & Nail (1 minute from Takenotsuka Station East Exit).\nUse the menu below for prices, online booking, directions and opening hours. Send us a message here for anything else and our staff will reply in order.`,
    tl: `Salamat po sa pag-add sa Yume Beauty Spa & Nail (1 minuto mula sa East Exit ng Takenotsuka Station).\nGamitin ang menu sa ibaba para sa presyo, online booking, lokasyon at oras. Mag-message lang po dito para sa ibang tanong at sasagot ang staff ayon sa pagkakasunod-sunod.`,
  },
};

const fromBot = (name) => Object.fromEntries(LANGS.map((lang) => [lang, A[name]({ lang, now: NOW, code: "", flags: {}, items: [], cat: null }).map((m) => m.text).join("\n")]));

const ENTRIES = [
  { title: "あいさつメッセージ (lời chào khi kết bạn)", keywords: ["(không có – dán vào あいさつメッセージ)"], text: PHASE_A.greeting },
  { title: "営業時間", keywords: ["営業時間", "Giờ mở cửa", "Hours", "Oras"], text: fromBot("hours") },
  { title: "ネイル・フェイシャル相談", keywords: ["ネイル・フェイシャル相談"], text: PHASE_A.consult },
  { title: "スタッフに相談", keywords: ["スタッフに相談", "スタッフ", "nhân viên", "staff", "tao po"], text: PHASE_A.staff },
  { title: "メニュー・料金", keywords: ["メニュー", "料金", "メニュー・料金", "Bảng giá", "giá", "menu", "price"], text: fromBot("menu") },
  { title: "WEB予約", keywords: ["予約", "WEB予約", "đặt lịch", "book", "booking"], text: fromBot("booking") },
  { title: "アクセス", keywords: ["アクセス", "住所", "địa chỉ", "address", "Saan po kayo"], text: fromBot("access") },
  { title: "お支払い方法", keywords: ["支払い", "お支払い", "PayPay", "thanh toán", "payment"], text: fromBot("payment") },
];

const lines = [
  "# Giai đoạn A – Câu trả lời tự động dán vào LINE Official Account Manager (tự sinh)",
  "",
  "Sinh bằng `node tools/export-faq.mjs` (cùng nguồn chữ với bot giai đoạn B; giá từ `assets/js/menu-data.js`). Ngày giả định: trước 12/12 – **sau 12/12 và sau 19/12 chạy lại lệnh** để bỏ câu \"đón khách từ 12/12\".",
  "",
  "Cách dán: LINE Official Account Manager → 応答メッセージ → 作成 → 「キーワード応答」 bật → nhập từng từ khóa → mỗi ngôn ngữ một bong bóng văn bản (tối đa 5 bong bóng, mỗi bong bóng ≤ 500 chữ). Từ khóa phải **trùng toàn bộ tin nhắn** của khách (LINE so khớp nguyên câu) – câu tự do của khách sẽ do nhân viên trả lời tay trong chat.",
  "",
];
for (const e of ENTRIES) {
  lines.push(`## ${e.title}`, "", `Từ khóa: ${e.keywords.map((k) => `\`${k}\``).join(", ")}`, "");
  for (const lang of LANGS) {
    const t = e.text[lang];
    const n = [...t].length;
    lines.push(`**Bong bóng ${lang.toUpperCase()}** (${n} chữ${n > LIMIT ? ` – VƯỢT ${LIMIT}, cắt bớt trước khi dán` : ""})`, "", "```", t, "```", "");
  }
}
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, lines.join("\n"));
console.log("Đã ghi", path.relative(process.cwd(), OUT));
const over = ENTRIES.flatMap((e) => LANGS.filter((l) => [...e.text[l]].length > LIMIT).map((l) => `${e.title}/${l}`));
if (over.length) console.log("Vượt 500 chữ:", over.join(", "));
