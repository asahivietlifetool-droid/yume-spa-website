// Chạy hội thoại mẫu 4 ngôn ngữ qua Worker (LINE giả lập, AI tắt = giai đoạn A) và ghi kết quả:
//   node tools/transcript.mjs  → docs/ket-qua-thu-4-ngon-ngu.md
// Dùng để giám đốc / ChatGPT / người bản xứ đọc duyệt câu chữ. Không chứa dữ liệu khách thật.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { harness, textEvent, postbackEvent, T_OPEN } from "../test/helpers.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(HERE, "../docs/ket-qua-thu-4-ngon-ngu.md");

const SCRIPTS = {
  "日本語 (ja)": [
    "こんにちは",
    "ワンカラーはいくらですか",
    "定額Premiumは何分かかりますか",
    "他店のジェルの付け替えオフはいくらですか？",
    "長さ出し10本とワンカラーでいくら？",
    "住所を教えてください",
    "Premiumは何時まで受付できますか？",
    "予約したいです",
    "明日の15時は空いていますか？",
    "カードは使えますか",
    "アトピーがあるのですがフェイシャルは大丈夫ですか",
    "スタッフと話したい",
    "（スタッフ対応中に）まだですか？",
    { tap: "a=resume" },
  ],
  "Tiếng Việt (vi)": [
    "Xin chào",
    "Sơn gel một màu giá bao nhiêu?",
    "Mẫu Premium làm mất bao lâu?",
    "Tháo gel tiệm khác bao nhiêu tiền?",
    "nối 10 móng + sơn 1 màu bao nhiêu?",
    "Tiệm ở đâu vậy?",
    "Mấy giờ tiệm đóng cửa?",
    "Mình muốn đặt lịch",
    "Có nhân viên nói tiếng Việt không?",
    "Mình bị dị ứng da, làm nail được không?",
    "nhân viên",
  ],
  "English (en)": [
    "Hello",
    "How much is one colour gel?",
    "How long does the Premium design take?",
    "How much is gel removal from another salon?",
    "price for 10 nail extensions with one colour?",
    "Where are you located?",
    "What is the last booking time for gel tip extensions Trend?",
    "I'd like to book",
    "Do you take credit cards?",
    "Is there wifi in the salon?",
    "human",
  ],
  "Tagalog (tl)": [
    "Hello po",
    "Magkano po ang one color gel nails?",
    "Gaano katagal po ang Premium design?",
    "Magkano po ang pagtanggal ng gel galing ibang salon?",
    "Magkano po ang extension 10 nails with one color?",
    "Saan po kayo?",
    "Anong oras po kayo bukas?",
    "Gusto ko pong magpa-book",
    "Pwede po bang magbayad ng card?",
    "tao po",
  ],
  "Đổi ngôn ngữ giữa chừng": ["ワンカラーはいくらですか", "Còn nối móng thì sao, bao nhiêu tiền?", "ok", "How about the address?"],
};

function render(msgs) {
  return msgs
    .map((m) => {
      const qr = (m.quickReply?.items || []).map((i) => i.action.label).join(" | ");
      // Tin bản đồ (location) của LINE: không có chữ, hiện tên + địa chỉ trên bản đồ ngay trong chat
      const body = m.type === "location" ? `*[bản đồ trong LINE: ${m.title} – ${m.address}]*` : m.text;
      return body.split("\n").map((l) => `> ${l}`).join("\n") + (qr ? `\n>\n> *[nút: ${qr}]*` : "");
    })
    .join("\n>\n");
}

const lines = [
  "# Kết quả thử hội thoại 4 ngôn ngữ (tự sinh)",
  "",
  `Sinh bằng \`node tools/transcript.mjs\` lúc dựng; chế độ **FAQ (chưa bật AI)**, đồng hồ giả 13/12/2026 14:00 JST. LINE và AI là bản giả lập; giá lấy từ \`assets/js/menu-data.js\`.`,
  "Người bản xứ (VI/EN/TL) nên đọc lại câu chữ trước khi bật cho khách thật. Câu tiếng Tagalog do AI dịch, **chưa có người bản xứ duyệt**.",
  "",
];

for (const [title, script] of Object.entries(SCRIPTS)) {
  const h = harness({ now: T_OPEN });
  const user = "U" + title.replace(/\W/g, "").slice(0, 8);
  lines.push(`## ${title}`, "");
  for (const step of script) {
    let ev;
    let label;
    if (typeof step === "object") {
      ev = postbackEvent(user, step.tap);
      label = `*(bấm nút ${step.tap === "a=resume" ? "自動応答の再開を依頼" : step.tap})*`;
    } else {
      const text = step.replace(/^（.*?）/, "");
      ev = textEvent(user, text);
      label = step;
    }
    await h.post([ev]);
    const r = h.repliesFor(ev.replyToken);
    lines.push(`**Khách:** ${label}`, "");
    lines.push(r.length ? render(r[0].body.messages) : "> *(bot không trả lời — nhân viên đang xử lý)*", "");
    h.advance(20_000);
  }
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, lines.join("\n") + "\n");
console.log("Đã ghi", path.relative(process.cwd(), OUT));
