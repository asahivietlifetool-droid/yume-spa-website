// Xuất ảnh Rich Menu NHỎ (PNG 2500×843, 6 ô, < 1 MB) cho 4 ngôn ngữ bằng Chrome chạy ẩn.
// Dùng hồ sơ Chrome tạm riêng (không đụng Chrome đang mở của người dùng).
// Chạy: node tools/render-richmenu.mjs   [CHROME=đường dẫn chrome.exe]
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DIR = path.resolve(HERE, "../richmenu");
const labels = fs.readFileSync(path.join(DIR, "labels.json"), "utf8");
const html = fs.readFileSync(path.join(DIR, "richmenu.html"), "utf8").replace("__LABELS__", labels.replace(/</g, "\\u003c"));

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "yume-richmenu-"));
const built = path.join(tmp, "richmenu.html");
fs.writeFileSync(built, html);

const chrome =
  process.env.CHROME ||
  ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe", "/usr/bin/google-chrome", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find((p) => fs.existsSync(p));
if (!chrome) throw new Error("Không tìm thấy Chrome. Đặt biến CHROME=đường dẫn chrome.exe");

for (const lang of ["ja", "vi", "en", "tl"]) {
  const out = path.join(DIR, `richmenu-${lang}.png`);
  execFileSync(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    `--user-data-dir=${path.join(tmp, "profile")}`,
    "--window-size=2500,843",
    `--screenshot=${out}`,
    `${pathToFileURL(built).href}?lang=${lang}`,
  ], { stdio: "ignore" });
  const kb = Math.round(fs.statSync(out).size / 1024);
  console.log(`richmenu-${lang}.png ${kb} KB`);
  if (kb > 1000) throw new Error(`${out} vượt 1 MB (giới hạn của LINE)`);
}
fs.rmSync(tmp, { recursive: true, force: true });
