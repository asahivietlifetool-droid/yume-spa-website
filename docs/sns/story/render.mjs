// Dựng PNG 1080×1920 cho story từ print/sns-story.html bằng Chrome headless (profile riêng, không đụng Chrome đang mở).
// Chạy:  node docs/sns/story/render.mjs                  → mọi story trong stories-3-26-12.json
//        node docs/sns/story/render.mjs st-1214          → chỉ story có id bắt đầu bằng "st-1214"
//        node docs/sns/story/render.mjs --check          → không chụp, đọc DOM (--dump-dom) xem story nào tràn khung
//                                                          hoặc có chữ trong vùng an toàn (250 px trên / 340 px dưới)
//        node docs/sns/story/render.mjs --f=stories-xx   → tệp dữ liệu khác
// Ảnh ra: docs/sns/story/img/<id>.png
import { readFileSync, mkdirSync, existsSync, statSync, rmSync } from "node:fs";
import { spawn } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join, resolve } from "node:path";
import { tmpdir } from "node:os";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "../../..");
const args = process.argv.slice(2);
const F = (args.find(a => a.startsWith("--f=")) || "--f=stories-3-26-12").slice(4);
const prefix = args.find(a => !a.startsWith("--")) || "";
const CHECK = args.includes("--check");
const CHROME = process.env.CHROME || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PAR = 3; // số Chrome chạy song song, mỗi cái một profile riêng

const stories = JSON.parse(readFileSync(join(HERE, F + ".json"), "utf8")).filter(s => s.id.startsWith(prefix));
const OUT = join(HERE, "img");
mkdirSync(OUT, { recursive: true });

function chrome(id, slot, extra) {
  const url = pathToFileURL(join(ROOT, "print", "sns-story.html")).href + `?f=${encodeURIComponent(F)}&id=${encodeURIComponent(id)}`;
  const a = ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1080,1920",
    "--virtual-time-budget=3000", "--allow-file-access-from-files", "--no-first-run", "--no-default-browser-check",
    `--user-data-dir=${join(tmpdir(), "yume-story-chrome-" + slot)}`, ...extra, url];
  return new Promise((ok, bad) => {
    let s = "";
    const p = spawn(CHROME, a, { stdio: ["ignore", "pipe", "ignore"] });
    p.stdout.on("data", d => (s += d));
    p.on("error", bad);
    p.on("exit", () => ok(s));
  });
}

async function one(s, slot) {
  if (CHECK) {
    const dom = await chrome(s.id, slot, ["--dump-dom"]);
    const ov = (dom.match(/data-overflow="(\w+)"/) || [])[1] || "unknown";
    const is = ((dom.match(/data-issues="([^"]*)"/) || [])[1] || "").replace(/&amp;/g, "&");
    return ov === "no" ? null : `${s.id}: ${ov} ${is}`;
  }
  const out = join(OUT, s.id + ".png");
  if (existsSync(out)) rmSync(out);
  await chrome(s.id, slot, [`--screenshot=${out}`]);
  if (!existsSync(out) || statSync(out).size < 20000) throw new Error("không ra ảnh: " + s.id);
  return null;
}

const queue = [...stories], bad = [];
let done = 0;
await Promise.all(Array.from({ length: PAR }, async (_, slot) => {
  while (queue.length) {
    const s = queue.shift();
    const r = await one(s, slot);
    if (r) bad.push(r);
    done++;
    if (!CHECK) console.log(`${done}/${stories.length}  img/${s.id}.png`);
  }
}));
if (CHECK) {
  bad.sort().forEach(b => console.log("TRÀN/VÙNG AN TOÀN  " + b));
  console.log(bad.length ? `${bad.length} story cần sửa` : `OK: ${stories.length} story không tràn, không có chữ trong vùng an toàn`);
  process.exit(bad.length ? 1 : 0);
}
