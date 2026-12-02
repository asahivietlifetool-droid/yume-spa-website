// Dựng PNG 1080×1350 cho kho bài từ print/sns-tip.html bằng Chrome headless (profile riêng, không đụng Chrome đang mở).
// Chạy:  node docs/sns/kho-bai/render.mjs                 → mọi thẻ trong the-20-26-12.js
//        node docs/sns/kho-bai/render.mjs ig-1221         → chỉ thẻ có id bắt đầu bằng "ig-1221"
//        node docs/sns/kho-bai/render.mjs --f=the-27-02-01 → tệp dữ liệu khác
// Ảnh ra: docs/sns/kho-bai/img/<id>.png
import { readFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { spawn } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join, resolve } from "node:path";
import { tmpdir } from "node:os";
import vm from "node:vm";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "../../..");
const args = process.argv.slice(2);
const F = (args.find(a => a.startsWith("--f=")) || "--f=the-20-26-12").slice(4);
const prefix = args.find(a => !a.startsWith("--")) || "";
const CHROME = process.env.CHROME || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(HERE, F + ".js"), "utf8"), ctx);
const ids = Object.keys(ctx.window.KHO_THE).filter(id => id.startsWith(prefix));
const OUT = join(HERE, "img");
mkdirSync(OUT, { recursive: true });
const profile = join(tmpdir(), "yume-kho-bai-chrome");

function shot(id) {
  const out = join(OUT, id + ".png");
  const url = pathToFileURL(join(ROOT, "print", "sns-tip.html")).href + `?f=${encodeURIComponent(F)}&id=${encodeURIComponent(id)}`;
  const a = ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1080,1350",
    "--virtual-time-budget=6000", "--allow-file-access-from-files", "--no-first-run", "--no-default-browser-check",
    `--user-data-dir=${profile}`, `--screenshot=${out}`, url];
  return new Promise((ok, bad) => {
    const p = spawn(CHROME, a, { stdio: "ignore" });
    p.on("error", bad);
    p.on("exit", () => (existsSync(out) && statSync(out).size > 10000 ? ok(out) : bad(new Error("không ra ảnh: " + id))));
  });
}

// --check: không chụp, chỉ đọc DOM (--dump-dom) xem thẻ nào tràn chữ (data-overflow="yes" do sns-tip.html tự đo).
function check(id) {
  const url = pathToFileURL(join(ROOT, "print", "sns-tip.html")).href + `?f=${encodeURIComponent(F)}&id=${encodeURIComponent(id)}`;
  const a = ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1080,1350",
    "--virtual-time-budget=6000", "--allow-file-access-from-files", "--no-first-run", `--user-data-dir=${profile}`, "--dump-dom", url];
  return new Promise((ok, bad) => {
    let s = "";
    const p = spawn(CHROME, a, { stdio: ["ignore", "pipe", "ignore"] });
    p.stdout.on("data", d => (s += d));
    p.on("error", bad);
    p.on("exit", () => ok((s.match(/data-overflow="(\w+)"/) || [])[1] || "unknown"));
  });
}
if (args.includes("--check")) {
  let bad = 0;
  for (const id of ids) { const r = await check(id); if (r !== "no") { bad++; console.log(`TRÀN/LỖI  ${id}: ${r}`); } }
  console.log(bad ? `${bad} thẻ cần sửa` : `OK: ${ids.length} thẻ không tràn`);
  process.exit(bad ? 1 : 0);
}

let n = 0;
for (const id of ids) {
  await shot(id);
  n++;
  console.log(`${n}/${ids.length}  img/${id}.png`);
}
