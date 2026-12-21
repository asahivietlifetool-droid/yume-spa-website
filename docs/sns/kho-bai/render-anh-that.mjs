// Dựng thẻ ảnh móng thật 1080×1350 có dải "12.19 GRAND OPEN" + đếm ngược, cho bài trong anh-that-0917.json.
// Chạy:  node docs/sns/kho-bai/render-anh-that.mjs          → mọi bài, 3 ngôn ngữ
//        node docs/sns/kho-bai/render-anh-that.mjs at-12    → một bài
// Ảnh ra: docs/sns/kho-bai/img/at-<ngày>-<ja|vi|en>.png. Chrome headless, profile riêng.
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { spawn } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";

const HERE = dirname(fileURLToPath(import.meta.url));
const CHROME = process.env.CHROME || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const only = process.argv[2] || "";
const data = JSON.parse(readFileSync(join(HERE, "anh-that-0917.json"), "utf8"));
const OUT = join(HERE, "img");
const TMP = join(tmpdir(), "yume-anh-that");
mkdirSync(OUT, { recursive: true });
mkdirSync(TMP, { recursive: true });

const T = {
  ja: { pill: (n) => `OPENまであと<b>${n}</b>日`, sub: (d) => d < 11 ? "12/12（土）からご来店OK" : d === 11 ? "明日12/12（土）からご来店OK" : d === 12 ? "本日からご来店受付スタート" : "ご来店受付中",
        kick: "Yume Beauty Spa & Nail｜竹ノ塚駅東口 徒歩1分", tag: "当店ネイリストの施術", day: "12/19（土）" },
  vi: { pill: (n) => `Còn <b>${n}</b> ngày khai trương`, sub: (d) => d < 11 ? "Nhận khách từ 12/12" : d === 11 ? "Mai 12/12 bắt đầu nhận khách" : d === 12 ? "Hôm nay bắt đầu nhận khách" : "Tiệm đang nhận khách",
        kick: "Yume Beauty Spa & Nail | Ga Takenotsuka, cửa Đông 1 phút", tag: "Mẫu thợ Yume làm", day: "Thứ Bảy 19/12" },
  en: { pill: (n) => `<b>${n}</b> days to go`, sub: (d) => d < 11 ? "Visits from 12 Dec" : d === 11 ? "Visits start tomorrow, 12 Dec" : d === 12 ? "Visits start today" : "Now welcoming guests",
        kick: "Yume Beauty Spa & Nail | 1 min from Takenotsuka Stn", tag: "By our nailists", day: "Sat 19 Dec" }
};

function html(p, lang) {
  const d = Number(p.ngay.slice(8, 10)), n = 19 - d, t = T[lang];
  const img = pathToFileURL(join(HERE, "anh-that", p.anh + ".jpg")).href;
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@700;800&family=Noto+Sans+JP:wght@500;700;900&family=Noto+Sans:wght@500;700;900&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;position:relative;font-family:${lang === "ja" ? '"Noto Sans JP"' : '"Noto Sans","Noto Sans JP"'},sans-serif;background:#2A1A12}
.ph{position:absolute;inset:0;background:url("${img}") center/cover}
.top{position:absolute;left:0;right:0;top:0;height:400px;background:linear-gradient(180deg,rgba(24,14,8,.9) 0%,rgba(24,14,8,.7) 55%,rgba(24,14,8,0) 100%)}
.wrap{position:absolute;left:60px;right:60px;top:48px;color:#fff}
body.duoi .top{top:auto;bottom:0;background:linear-gradient(0deg,rgba(24,14,8,.9) 0%,rgba(24,14,8,.7) 55%,rgba(24,14,8,0) 100%)}
body.duoi .wrap{top:auto;bottom:54px}
body.duoi .tag{bottom:auto;top:28px}
.kick{font-size:25px;letter-spacing:.06em;color:#F0D28A;font-weight:700}
.big{font-family:"Shippori Mincho",serif;font-weight:800;font-size:84px;line-height:1.08;margin-top:10px;letter-spacing:0;white-space:nowrap;
 background:linear-gradient(160deg,#C8962E 10%,#F3DB97 48%,#C8962E 90%);-webkit-background-clip:text;background-clip:text;color:transparent}
.row{display:flex;align-items:center;gap:18px;margin-top:22px;flex-wrap:wrap}
.pill{background:linear-gradient(135deg,#A8791F,#D9B054);color:#fff;font-weight:900;font-size:34px;padding:8px 26px;border-radius:40px;box-shadow:0 4px 14px rgba(0,0,0,.25)}
.pill b{font-size:46px;margin:0 4px}
.sub{font-size:31px;font-weight:700;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.6)}
.tag{position:absolute;right:28px;bottom:28px;background:rgba(30,20,12,.62);color:#fff;font-size:24px;padding:8px 18px;border-radius:6px;letter-spacing:.03em}
</style></head><body class="${p.vitri || ""}">
<div class="ph"></div><div class="top"></div>
<div class="wrap"><div class="kick">${t.kick}</div>
<div class="big">12.19 GRAND OPEN</div>
<div class="row"><span class="pill">${t.pill(n)}</span><span class="sub">${t.sub(d)}</span></div></div>
<div class="tag">${t.tag}</div>
</body></html>`;
}

function shot(file, out) {
  const a = ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1080,1350",
    "--virtual-time-budget=8000", "--allow-file-access-from-files", "--no-first-run", "--no-default-browser-check",
    `--user-data-dir=${join(tmpdir(), "yume-kho-bai-chrome")}`, `--screenshot=${out}`, pathToFileURL(file).href];
  return new Promise((ok, bad) => {
    const p = spawn(CHROME, a, { stdio: "ignore" });
    p.on("error", bad);
    p.on("exit", () => (existsSync(out) && statSync(out).size > 10000 ? ok(out) : bad(new Error("không ra ảnh: " + out))));
  });
}

let n = 0;
for (const p of data.posts.filter((p) => p.id.startsWith(only))) {
  for (const lang of ["ja", "vi", "en"]) {
    const f = join(TMP, `${p.id}-${lang}.html`);
    writeFileSync(f, html(p, lang));
    await shot(f, join(OUT, `${p.id}-${lang}.png`));
    n++;
  }
}
console.log(`OK: ${n} thẻ → docs/sns/kho-bai/img/at-*.png`);
