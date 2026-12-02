// Xuất ảnh Rich Menu nhỏ của LINE (2500×843, < 1 MB) từ print/line-richmenu-nho.html bằng Chrome chạy ẩn.
// Dùng hồ sơ Chrome tạm riêng (không đụng Chrome đang mở). Chạy: node tools/render-line-richmenu.mjs  [CHROME=đường dẫn chrome.exe]
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(ROOT, "print", "line-richmenu-nho.html");
const out = path.join(ROOT, "docs", "line", "richmenu-nho-ja.png");
const chrome =
  process.env.CHROME ||
  ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe", "/usr/bin/google-chrome", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find((p) => fs.existsSync(p));
if (!chrome) throw new Error("Không tìm thấy Chrome. Đặt biến CHROME=đường dẫn chrome.exe");

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "yume-richmenu-"));
execFileSync(chrome, [
  "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
  `--user-data-dir=${path.join(tmp, "profile")}`, "--window-size=2500,843", `--screenshot=${out}`, pathToFileURL(src).href,
], { stdio: "ignore" });
fs.rmSync(tmp, { recursive: true, force: true });
const kb = Math.round(fs.statSync(out).size / 1024);
console.log(`${path.relative(ROOT, out)} ${kb} KB`);
if (kb > 1000) throw new Error("Ảnh vượt 1 MB (giới hạn của LINE)");
