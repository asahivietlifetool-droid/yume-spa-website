// Rich Menu cho Messaging API (giai đoạn B).
//   node tools/richmenu.mjs            → chỉ sinh richmenu/richmenu-<lang>.json (không gọi LINE)
//   node tools/richmenu.mjs --apply    → tạo 4 rich menu trên LINE, tải ảnh, đặt bản tiếng Nhật làm mặc định,
//                                        in ra RICHMENU_IDS để dán vào wrangler.toml
// --apply cần biến môi trường LINE_CHANNEL_ACCESS_TOKEN (giám đốc tự dán trong cửa sổ PowerShell, không lưu vào tệp).
// Giai đoạn A (chưa có Worker) KHÔNG dùng tệp này: tạo rich menu trong LINE Official Account Manager theo docs/HUONG-DAN-GIAM-DOC.md (bước A5).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { FACTS } from "../src/facts.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DIR = path.resolve(HERE, "../richmenu");
const LANGS = ["ja", "vi", "en", "tl"];
const labels = JSON.parse(fs.readFileSync(path.join(DIR, "labels.json"), "utf8"));

// Lưới 3×2 trên ảnh NHỎ 2500×843 (giám đốc 2/12: menu lớn chiếm nhiều màn hình khách; Messaging API cho 6 ô ở cỡ nhỏ, OA Manager thì không)
export const SIZE = { width: 2500, height: 843 };
const W = [833, 834, 833];
const H = [421, 422];
function bounds(i) {
  const col = i % 3;
  const row = Math.floor(i / 3);
  return { x: W.slice(0, col).reduce((a, b) => a + b, 0), y: H.slice(0, row).reduce((a, b) => a + b, 0), width: W[col], height: H[row] };
}

export function buildMenu(lang) {
  return {
    size: { ...SIZE },
    selected: true,
    name: `yume-${lang}-v1`,
    chatBarText: labels.chatBar[lang],
    areas: labels.cells.map((c, i) => {
      const label = c.label[lang];
      // Ô "メニュー・料金" mở thẳng bảng menu trượt trên trang chủ (#menu-list) như rich menu giai đoạn A (giám đốc 1/12)
      const action =
        c.action === "uri"
          ? { type: "uri", label, uri: FACTS[c.url || "bookingUrl"][lang] }
          : { type: "postback", label, data: c.data, displayText: label };
      return { bounds: bounds(i), action };
    }),
  };
}

function writeJson() {
  for (const lang of LANGS) {
    const f = path.join(DIR, `richmenu-${lang}.json`);
    fs.writeFileSync(f, JSON.stringify(buildMenu(lang), null, 2) + "\n");
    console.log("Đã ghi", path.relative(process.cwd(), f));
  }
}

async function api(method, url, token, body, type = "application/json") {
  const res = await fetch(url, {
    method,
    headers: { Authorization: `Bearer ${token}`, ...(body ? { "Content-Type": type } : {}) },
    body: body ? (type === "application/json" ? JSON.stringify(body) : body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${url} → ${res.status} ${text}`);
  return text ? JSON.parse(text) : {};
}

async function apply() {
  const token = process.env.LINE_CHANNEL_ACCESS_TOKEN;
  if (!token) throw new Error("Thiếu LINE_CHANNEL_ACCESS_TOKEN (dán trong PowerShell: $env:LINE_CHANNEL_ACCESS_TOKEN = \"...\")");
  const ids = {};
  for (const lang of LANGS) {
    const menu = buildMenu(lang);
    await api("POST", "https://api.line.me/v2/bot/richmenu/validate", token, menu);
    const { richMenuId } = await api("POST", "https://api.line.me/v2/bot/richmenu", token, menu);
    const png = fs.readFileSync(path.join(DIR, `richmenu-${lang}.png`));
    await api("POST", `https://api-data.line.me/v2/bot/richmenu/${richMenuId}/content`, token, png, "image/png");
    const aliasId = `yume-${lang}`;
    try {
      await api("POST", `https://api.line.me/v2/bot/richmenu/alias/${aliasId}`, token, { richMenuId });
    } catch {
      await api("POST", "https://api.line.me/v2/bot/richmenu/alias", token, { richMenuAliasId: aliasId, richMenuId });
    }
    ids[lang] = richMenuId;
    console.log(`${lang}: ${richMenuId}`);
  }
  await api("POST", `https://api.line.me/v2/bot/user/all/richmenu/${ids.ja}`, token);
  console.log("\nĐã đặt rich menu tiếng Nhật làm mặc định cho mọi người.");
  console.log("Dán dòng sau vào wrangler.toml rồi đặt RICHMENU_PER_LANGUAGE = \"true\" và deploy lại:");
  console.log(`RICHMENU_IDS = '${JSON.stringify(ids)}'`);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  writeJson();
  if (process.argv.includes("--apply")) apply().catch((e) => {
    console.error(String(e.message || e));
    process.exit(1);
  });
}
