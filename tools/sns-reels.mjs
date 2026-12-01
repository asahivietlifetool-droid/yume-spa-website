// Dựng Reels dọc 1080×1920 cho mạng xã hội từ docs/sns/reels/reels.json.
// Cần: Chrome (chụp lớp chữ nền trong suốt từ print/sns-reel.html) và ffmpeg có bộ mã H.264
// (biến môi trường FFMPEG, hoặc tự tìm ffmpeg đi kèm CapCut). Clip gốc Pexels tải về docs/sns/reels/src/.
// Kết quả: docs/sns/reels/out/<id>-<lang>.mp4 (+ ảnh bìa .jpg). Thư mục src/, build/, out/ không đưa lên git.
// Chạy: node tools/sns-reels.mjs [--only r1,r2] [--lang ja,vi]
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = resolve(import.meta.dirname, "..");
const DIR = join(ROOT, "docs/sns/reels");
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1].split(",") : null; };
const only = arg("--only"), langs = arg("--lang") || ["ja", "vi", "en"];

const data = JSON.parse(readFileSync(join(DIR, "reels.json"), "utf8"));
writeFileSync(join(DIR, "reels.js"), "window.REELS = " + JSON.stringify(data) + ";\n", "utf8");

const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
function findFfmpeg() {
  if (process.env.FFMPEG) return process.env.FFMPEG;
  const cap = join(process.env.LOCALAPPDATA || "", "CapCut/Apps");
  if (existsSync(cap)) {
    const vers = readdirSync(cap).filter(v => existsSync(join(cap, v, "ffmpeg.exe")))
      .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
    if (vers.length) return join(cap, vers[0], "ffmpeg.exe");
  }
  return "ffmpeg";
}
const FF = findFfmpeg();
const profile = join(DIR, "build/chrome-profile");
for (const d of ["src", "build", "out"]) mkdirSync(join(DIR, d), { recursive: true });

async function download(url, file) {
  if (existsSync(file) && statSync(file).size > 100000) return;
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) throw new Error(`tải ${url}: ${res.status}`);
  writeFileSync(file, Buffer.from(await res.arrayBuffer()));
}
function shot(id, lang, layer, file) {
  const url = pathToFileURL(join(ROOT, "print/sns-reel.html")).href + `?id=${id}&lang=${lang}&layer=${layer}`;
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--default-background-color=00000000",
    "--window-size=1080,1920", "--allow-file-access-from-files", "--virtual-time-budget=4000",
    `--user-data-dir=${profile}`, `--screenshot=${file}`, url], { stdio: "ignore" });
  if (!existsSync(file)) throw new Error("không chụp được " + file);
}

for (const r of data.reels) {
  if (only && !only.includes(r.id)) continue;
  const c = r.clip, src = join(DIR, "src", c.src.split("/").pop());
  await download(c.src, src);
  const out = +(c.dur * c.speed).toFixed(2);
  const crop = c.crop ? `crop=${c.crop}` : "crop=iw:'min(ih,iw*16/9)'";
  for (const L of langs) {
    const a = join(DIR, "build", `${r.id}-${L}-a.png`), b = join(DIR, "build", `${r.id}-${L}-b.png`);
    shot(r.id, L, "a", a); shot(r.id, L, "b", b);
    const mp4 = join(DIR, "out", `${r.id}-${L}.mp4`);
    const fc = `[0:v]setpts=${c.speed}*(PTS-STARTPTS),${crop},scale=1080:1920:flags=lanczos,setsar=1,fps=30,format=yuv420p[v];` +
      `[2:v]format=rgba,fade=t=in:st=0.9:d=0.35:alpha=1[b];[v][1:v]overlay=0:0:shortest=1[v1];[v1][b]overlay=0:0:shortest=1,format=yuv420p[o]`;
    execFileSync(FF, ["-hide_banner", "-loglevel", "error", "-y", "-ss", String(c.start), "-t", String(c.dur), "-i", src,
      "-loop", "1", "-framerate", "30", "-i", a, "-loop", "1", "-framerate", "30", "-i", b,
      "-filter_complex", fc, "-map", "[o]", "-t", String(out), "-an", "-c:v", "h264_mf", "-b:v", "6M", "-r", "30",
      "-movflags", "+faststart", mp4], { stdio: "inherit" });
    execFileSync(FF, ["-hide_banner", "-loglevel", "error", "-y", "-ss", String(Math.min(2, out - 0.5)), "-i", mp4,
      "-frames:v", "1", "-q:v", "3", mp4.replace(/\.mp4$/, ".jpg")], { stdio: "inherit" });
    console.log(`${r.id}-${L}.mp4  ${out}s  ${(statSync(mp4).size / 1048576).toFixed(1)} MB`);
  }
}
