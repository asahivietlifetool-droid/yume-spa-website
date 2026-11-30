#!/usr/bin/env node
// Sửa chữ trên ảnh Canva bằng print/fix-canva2.html (1/12/2026).
//   node tools/sns-fix.mjs docs/sns/canva/fixes.json
// fixes.json: { "<tên>": { "lang": "vi", "patches": [ {x,y,w,h,bg,text,size,color,font,align,soft}, ... ] } }
// Đọc docs/sns/canva/<tên>-raw.png → ghi docs/sns/canva/<tên>.png. Không có patch vẫn thêm nhãn ảnh minh họa.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const spec = JSON.parse(fs.readFileSync(path.resolve(process.argv[2] || "docs/sns/canva/fixes.json"), "utf8"));
const only = process.argv.slice(3);
const page = pathToFileURL(path.join(ROOT, "print/fix-canva2.html")).href;
for (const [name, s] of Object.entries(spec)) {
  if (only.length && !only.includes(name)) continue;
  const raw = `../docs/sns/canva/${name}-raw.png`;
  const out = path.join(ROOT, "docs/sns/canva", `${name}.png`);
  const url = `${page}?img=${encodeURIComponent(raw)}&lang=${s.lang}#${encodeURIComponent(JSON.stringify(s.patches || []))}`;
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
    "--window-size=1080,1440", "--virtual-time-budget=6000", `--screenshot=${out}`, url], { stdio: "ignore" });
  console.log("đã sửa", name);
}
