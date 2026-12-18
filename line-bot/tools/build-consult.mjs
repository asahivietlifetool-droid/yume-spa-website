// Sinh line-bot/src/consult-data.js từ câu trả lời giai đoạn A (docs/line/tra-loi-tu-dong.json, đã qua ChatGPT rà chéo).
// Bot dùng NGUYÊN VĂN các bong bóng: chọn ngôn ngữ, menu tư vấn, tư vấn móng (2 bong bóng), tư vấn da mặt (2 bong bóng),
// làm mẫu nail có thời hạn (2 bong bóng, tùy chọn – hạn đọc từ menu-data.js, xem src/campaign.js).
// Chạy:   node tools/build-consult.mjs                 (ghi tệp; nguồn mặc định xem SOURCES)
//         node tools/build-consult.mjs --from <json>   (lấy từ tệp khác, vd. repo web, và cập nhật bản sao data/)
//         node tools/build-consult.mjs --check         (chỉ kiểm, lệch thì thoát mã 1)
// Không sửa tay src/consult-data.js.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BOT = path.resolve(HERE, "..");
const ROOT = path.resolve(BOT, "..");
const REPO_JSON = path.join(ROOT, "docs/line/tra-loi-tu-dong.json");
const SNAPSHOT = path.join(BOT, "data/tra-loi-tu-dong.json");
const OUT = path.join(BOT, "src/consult-data.js");

// Mục cần lấy trong JSON, theo "title" (đổi title trong JSON thì sửa ở đây).
const PICK = {
  ja: { lang: "言語 日本語", menu: "ネイル・フェイシャル相談", nail: "ネイルの相談", skin: "肌の相談" },
  vi: { lang: "言語 Tiếng Việt", menu: "VI Tư vấn", nail: "VI Tư vấn móng", skin: "VI Tư vấn da mặt" },
  en: { lang: "言語 English", menu: "EN Advice", nail: "EN Nail advice", skin: "EN Skin advice" },
  tl: { lang: "言語 Tagalog", menu: "TL Konsulta", nail: "TL Tungkol sa kuko", skin: "TL Tungkol sa balat" },
};
const LANGS = Object.keys(PICK);
const KINDS = ["lang", "menu", "nail", "skin"];
// 期間限定 ネイルモデル募集 (menu-data.js cat "model", A10; giám đốc 18/12/2026): mục TÙY CHỌN – sau hạn xóa khỏi JSON cũng được.
// Không nằm trong KINDS (không phải chữ nút): bot khớp riêng và chỉ trả lời trong hạn (src/campaign.js).
const MODEL_PICK = { ja: "ネイルモデル", vi: "VI Làm mẫu nail", en: "EN Nail model", tl: "TL Nail model" };
// Dòng làm mẫu trong câu chào (greeting, chỉ có tiếng Nhật) – bot chèn vào câu chào tiếng Nhật khi còn hạn.
const MODEL_GREETING_RE = /ネイルモデル/;

// Chuẩn hóa giống src/text.js › analyze().flat để phát hiện từ khóa trùng nhau giữa các mục.
const norm = (s) =>
  String(s)
    .normalize("NFKC")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .normalize("NFC")
    .replace(/đ/g, "d")
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9぀-ヿ一-龯々ー¥]+/g, " ")
    .replace(/([a-z0-9]+)/g, " $1 ")
    .replace(/\s+/g, " ")
    .trim();

export function buildConsult(J) {
  const out = { kinds: KINDS, langs: LANGS };
  const seen = new Map();
  for (const kind of KINDS) out[kind] = {};
  for (const lang of LANGS) {
    const list = J[lang];
    if (!Array.isArray(list)) throw new Error(`JSON thiếu mảng "${lang}"`);
    for (const kind of KINDS) {
      const title = PICK[lang][kind];
      const e = list.find((x) => x.title === title);
      if (!e) throw new Error(`Không thấy mục "${title}" (${lang})`);
      const texts = e.bubbles.filter((b) => typeof b === "string");
      const rich = e.bubbles.filter((b) => typeof b !== "string").map((b) => b.rich);
      if ((kind === "nail" || kind === "skin") && (texts.length !== 2 || rich.length)) throw new Error(`"${title}" phải có đúng 2 bong bóng chữ`);
      if (!texts.length) throw new Error(`"${title}" không có bong bóng chữ`);
      for (const k of e.keywords) {
        const n = norm(k);
        const prev = seen.get(n);
        if (prev && (prev.kind !== kind || prev.lang !== lang)) throw new Error(`Từ khóa "${k}" trùng giữa ${prev.kind}/${prev.lang} và ${kind}/${lang}`);
        seen.set(n, { kind, lang });
      }
      out[kind][lang] = { title, keywords: e.keywords, bubbles: texts, ...(rich.length ? { richSkipped: rich } : {}) };
    }
  }
  // Làm mẫu nail: có đủ 4 ngôn ngữ hoặc không có mục nào (đã gỡ sau hạn); thiếu một vài ngôn ngữ = lỗi.
  const found = LANGS.map((lang) => [lang, J[lang].find((x) => x.title === MODEL_PICK[lang])]);
  const missing = found.filter(([, e]) => !e).map(([lang]) => `"${MODEL_PICK[lang]}" (${lang})`);
  if (missing.length && missing.length < LANGS.length) throw new Error(`Câu làm mẫu nail thiếu ngôn ngữ: ${missing.join(", ")}`);
  out.model = null;
  if (!missing.length) {
    out.model = {};
    for (const [lang, e] of found) {
      const texts = e.bubbles.filter((b) => typeof b === "string");
      if (texts.length !== 2 || texts.length !== e.bubbles.length) throw new Error(`"${e.title}" phải có đúng 2 bong bóng chữ`);
      for (const k of e.keywords) {
        const n = norm(k);
        const prev = seen.get(n);
        if (prev && (prev.kind !== "model" || prev.lang !== lang)) throw new Error(`Từ khóa "${k}" trùng giữa ${prev.kind}/${prev.lang} và model/${lang}`);
        seen.set(n, { kind: "model", lang });
      }
      out.model[lang] = { title: e.title, keywords: e.keywords, bubbles: texts };
    }
  }
  const greet = (J.greeting || []).filter((b) => typeof b === "string").join("\n").split("\n");
  const line = out.model ? greet.find((l) => MODEL_GREETING_RE.test(l)) : null;
  out.modelGreeting = line ? { ja: line } : null;
  return out;
}

export function render(data, sourceLabel) {
  return `// TỰ SINH bởi tools/build-consult.mjs từ ${sourceLabel} – KHÔNG sửa tay.
// Nguyên văn câu trả lời giai đoạn A (giám đốc duyệt, ChatGPT rà chéo). Bong bóng {rich} (ảnh trong OA Manager) bot không gửi được → bỏ, thay bằng nút trả lời nhanh.
export const CONSULT = ${JSON.stringify(data, null, 2)};
`;
}

function resolveSource(argv) {
  const i = argv.indexOf("--from");
  if (i >= 0 && argv[i + 1]) return { file: path.resolve(argv[i + 1]), external: true };
  if (fs.existsSync(REPO_JSON)) return { file: REPO_JSON, external: false };
  return { file: SNAPSHOT, external: false };
}

function main() {
  const argv = process.argv.slice(2);
  const check = argv.includes("--check");
  const src = resolveSource(argv);
  const raw = fs.readFileSync(src.file, "utf8");
  const J = JSON.parse(raw);
  const text = render(buildConsult(J), "docs/line/tra-loi-tu-dong.json");
  const problems = [];
  if (check) {
    const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
    if (cur !== text) problems.push("src/consult-data.js lệch với JSON → chạy: node tools/build-consult.mjs");
    if (fs.existsSync(REPO_JSON) && fs.existsSync(SNAPSHOT) && fs.readFileSync(REPO_JSON, "utf8") !== fs.readFileSync(SNAPSHOT, "utf8")) {
      problems.push("data/tra-loi-tu-dong.json khác docs/line/tra-loi-tu-dong.json → chạy: node tools/build-consult.mjs --from ../docs/line/tra-loi-tu-dong.json");
    }
    if (problems.length) {
      for (const p of problems) console.error(p);
      process.exit(1);
    }
    console.log(`consult-data.js khớp ${path.relative(BOT, src.file)}`);
    return;
  }
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, text);
  if (src.file !== SNAPSHOT) {
    fs.mkdirSync(path.dirname(SNAPSHOT), { recursive: true });
    fs.writeFileSync(SNAPSHOT, raw);
  }
  console.log(`Đã ghi src/consult-data.js từ ${src.file}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
