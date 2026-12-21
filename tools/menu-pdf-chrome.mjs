#!/usr/bin/env node
// Bản thay cho tools/menu-pdf.mjs khi máy không có Playwright: điều khiển Chrome cài sẵn qua DevTools Protocol
// (Node 22+ có sẵn fetch và WebSocket, không cần cài gì).
//   node tools/menu-pdf-chrome.mjs          (chạy sau node tools/build.mjs)
// Kết quả giống menu-pdf.mjs: assets/menu/yume-spa-menu-{ja,vi,en}.pdf và .png.
// Đường dẫn Chrome khác thì đặt biến môi trường CHROME.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "assets/menu");
fs.mkdirSync(OUT, { recursive: true });
const CHROME = [process.env.CHROME,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  path.join(process.env.LOCALAPPDATA || "", "Google/Chrome/Application/chrome.exe"),
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome"].find((p) => p && fs.existsSync(p));
if (!CHROME) throw new Error("Không tìm thấy Chrome – đặt biến môi trường CHROME");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9300 + Math.floor(Math.random() * 600);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "yume-pdf-"));
const chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  "--no-first-run", "--no-default-browser-check", "--disable-gpu", "about:blank"], { stdio: "ignore" });

let targets;
for (let i = 0; i < 75 && !targets; i++) {
  try { const r = await fetch(`http://127.0.0.1:${port}/json/list`); if (r.ok) targets = await r.json(); } catch { await sleep(200); }
}
const target = targets && targets.find((t) => t.type === "page");
if (!target) { chrome.kill(); throw new Error("Chrome không mở cổng DevTools"); }

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let seq = 0;
const pending = new Map(), waiters = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); }
  else if (m.method) for (const w of waiters.filter((w) => w.method === m.method)) { waiters.splice(waiters.indexOf(w), 1); w.res(m.params); }
};
const send = (method, params = {}) => new Promise((res, rej) => { const id = ++seq; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });
const once = (method) => new Promise((res) => waiters.push({ method, res }));
const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value;

try {
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 794, height: 1123, deviceScaleFactor: 2, mobile: false });
  // 21/12/2026: thêm 2 bản song ngữ (chữ Nhật lớn + Việt / Anh nhỏ) cho nút 印刷・PDF – chỉ PDF, không xuất PNG
  for (const [lang, file] of [["ja", "menu/index.html"], ["vi", "vi/menu/index.html"], ["en", "en/menu/index.html"], ["ja-vi", "menu/ja-vi/index.html"], ["ja-en", "menu/ja-en/index.html"]]) {
    await send("Emulation.setEmulatedMedia", { media: "" });
    const loaded = once("Page.loadEventFired");
    await send("Page.navigate", { url: pathToFileURL(path.join(ROOT, file)).href });
    await loaded;
    await evaluate("document.fonts.ready.then(() => true)");
    await sleep(1500); // phông Google tải chậm
    await send("Emulation.setEmulatedMedia", { media: "print" });
    const overflow = await evaluate("(() => { const s = document.querySelector('.sheet'); return s.scrollHeight - s.clientHeight; })()");
    if (overflow > 2) console.log(`CẢNH BÁO ${lang}: nội dung dài hơn A4 ${overflow}px`);
    const pdf = await send("Page.printToPDF", { printBackground: true, preferCSSPageSize: true, paperWidth: 8.27, paperHeight: 11.69, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 });
    fs.writeFileSync(path.join(OUT, `yume-spa-menu-${lang}.pdf`), Buffer.from(pdf.data, "base64"));
    if (lang.includes("-")) { console.log("Đã xuất " + lang); continue; }
    // Ảnh PNG: mở khung cao bằng cả trang rồi mới đo .sheet (captureBeyondViewport tự đổi khung làm lệch vị trí).
    const fullH = await evaluate("Math.ceil(document.documentElement.scrollHeight)");
    await send("Emulation.setDeviceMetricsOverride", { width: 794, height: fullH, deviceScaleFactor: 2, mobile: false });
    await sleep(300);
    const r = await evaluate("(() => { scrollTo(0, 0); const b = document.querySelector('.sheet').getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height }; })()");
    const png = await send("Page.captureScreenshot", { format: "png", clip: { x: r.x, y: r.y, width: r.w, height: r.h, scale: 1 } });
    await send("Emulation.setDeviceMetricsOverride", { width: 794, height: 1123, deviceScaleFactor: 2, mobile: false });
    fs.writeFileSync(path.join(OUT, `yume-spa-menu-${lang}.png`), Buffer.from(png.data, "base64"));
    console.log("Đã xuất " + lang);
  }
} finally {
  ws.close();
  chrome.kill();
  await sleep(500);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* Chrome còn giữ tệp: để hệ điều hành dọn */ }
}
