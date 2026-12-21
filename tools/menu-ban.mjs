#!/usr/bin/env node
// Menu đặt bàn (bản in A4, sang trọng, có ảnh mẫu) dựng từ assets/js/menu-data.js – một nguồn giá duy nhất.
//   node tools/menu-ban.mjs            → print/menu-ban/*.html + *.pdf
// Bản in (giám đốc 21/12/2026: "ưu tiên 2 loại: chữ Nhật lớn + Việt nhỏ, chữ Nhật lớn + Anh nhỏ"):
//   "ja-vi" (chữ Nhật lớn + tiếng Việt nhỏ) · "ja" (chữ Nhật lớn + tiếng Anh nhỏ) · "vi" (chữ Việt lớn + tiếng Nhật nhỏ, giữ để nhân viên dùng).
//   Ngôn ngữ nhỏ có ở: tên, tiêu đề nhóm, câu mô tả ngắn (d) và ghi chú từng mục, để khách đọc được điều kiện bằng tiếng của mình.
//   Thứ tự món theo c.view (như trang web).
// Mỗi bản: một quyển đầy đủ + mỗi mảng một tệp (A ネイル, B フェイシャル, C ムダ毛ケア, D セット) + tờ ưu đãi khai trương riêng (có hạn).
// Ảnh: assets/img/menu, assets/img/photos (Unsplash/Pexels, nguồn ở assets/img/photos/CREDITS.md) – luôn ghi "イメージ".
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "print/menu-ban");
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/js/menu-data.js"), "utf8"), ctx);
const M = ctx.window.YUME_MENU;
const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const yen = n => "¥" + Number(n).toLocaleString("en-US");

const ED = {
  "ja-vi": { main: "ja", sub: "vi", html: "ja" },
  ja: { main: "ja", sub: "en", html: "ja" },
  vi: { main: "vi", sub: "ja", html: "vi" },
};
const TXT = {
  ja: { menu: "MENU", cover: "メニュー・料金表", segs: "ネイル ・ フェイシャル ・ ムダ毛ケア", hours: "営業時間 10:00–22:00（最終受付 20:30）", pay: "お支払い：現金・クレジットカード・交通系IC・iD・QUICPay+・PayPayほかQRコード決済（コース・プランは各注記のとおり）", book: "WEB予約・LINE", img: "写真はすべてイメージです", tax: "表示価格はすべて税込です", course: "コース料金", time: "目安", per: "1回あたり", photoNote: "写真はイメージです", opening: "オープン記念", until: "2027年1月25日まで", page: "ページ", sets: "セットメニュー", ask: "店頭でご案内" },
  vi: { menu: "MENU", cover: "Bảng giá dịch vụ", segs: "Nail · Chăm sóc da mặt · Chăm sóc lông", hours: "Giờ mở cửa 10:00–22:00 (nhận khách cuối 20:30)", pay: "Thanh toán: tiền mặt, thẻ, thẻ IC giao thông, iD, QUICPay+, PayPay và ví QR khác (gói, khóa: xem ghi chú từng mục)", book: "Đặt lịch online · LINE", img: "Tất cả là ảnh minh họa", tax: "Giá đã gồm thuế", course: "Giá gói", time: "Thời gian", per: "mỗi lần", photoNote: "Ảnh minh họa", opening: "Ưu đãi khai trương", until: "đến hết 25/1/2027", page: "trang", sets: "Combo", ask: "Tư vấn tại quán" },
  en: { menu: "MENU", cover: "Menu & prices", segs: "Nails · Facials · Hair care", hours: "Open 10:00–22:00 (last booking 20:30)", pay: "Payment: cash, credit card, transit IC, iD, QUICPay+, PayPay and other QR payments (courses and plans: see each note)", book: "Web booking · LINE", img: "All photos are for illustration", tax: "All prices include tax", course: "Course price", time: "Time", per: "per visit", photoNote: "Photos for illustration", opening: "Grand opening", until: "until 25 January 2027", page: "page", sets: "Set menu", ask: "Ask at the salon" },
};
const T = (ed) => TXT[ED[ed].main], T2 = (ed) => TXT[ED[ed].sub];
// Ảnh mở đầu từng mảng (3 ảnh dọc 4:5)
const HERO = {
  "g-nail": ["trend", "premium", "foot"],
  "g-facial": ["facial-mask", "facial-glow", "facial-scope"],
  "g-hair": ["hair-set", "hair-legs", "hair-back"],
};
// Ảnh: dùng bản JPEG trong print/menu-ban/img (tools/menu-ban-jpg.py) nếu có – PDF nhẹ hơn ~10 lần; không có thì dùng WebP.
const img = k => fs.existsSync(path.join(OUT, "img", k + "-720.jpg")) ? `img/${k}-720.jpg` : `../../assets/img/menu/${k}-720.webp`;

function price(it, L, u) {
  if (it.soon) return `<span class="tag">${esc(u.soon)}</span>`;
  if (it.free) return `<span class="tag gold">${esc(u.free)}</span>`;
  if (it.ask || it.price == null) return `<span class="tag">${esc(u.ask)}</span>`;
  const p = yen(it.price);
  if (!it.from) return p;
  return L === "ja" ? `${p}<small>〜</small>` : `<small>${esc(u.from)}</small>${p}`;
}

function rows(cat, ed) {
  const L = ED[ed].main, S = ED[ed].sub, u = M.ui[L];
  const courses = cat.courses || [];
  let h = "", lastSub = null;
  const head = `<tr class="th"><th></th>${cat.time !== false ? `<th class="t">${esc(T(ed).time)}</th>` : ""}<th class="p">${esc(u.price)}</th>${courses.map(([k]) => `<th class="p c">${esc(u[k])}</th>`).join("")}</tr>`;
  for (const it of (cat.view || cat.items.map((_, k) => k)).map((k) => cat.items[k]).filter((it) => !it.hidden)) {
    if (it.sub) {
      lastSub = it.sub;
      const span = 2 + (cat.time !== false ? 1 : 0) + courses.length;
      h += `<tr class="sub"><td colspan="${span}">${it.simg ? `<img src="${img(it.simg)}" alt="">` : ""}<span>${esc(it.sub[L])}</span><em>${esc(it.sub[S] || "")}</em></td></tr>`;
    }
    const nm = esc(it.n[L]), sn = it.n[S] && it.n[S] !== it.n[L] ? `<span class="sn">${esc(it.n[S])}</span>` : "";
    const badge = it.star ? `<span class="star">${esc(u.star)}</span>` : it.top ? `<span class="star">★</span>` : "";
    // 21/12/2026: da mặt – in câu お悩み thay mô tả ngắn; プリヴェ in thêm lý do chọn
    const two = (o, c = "") => (o && o[L] ? `<div class="d${c}">${esc(o[L])}</div>` : "") + (o && o[S] && o[S] !== o[L] ? `<div class="d2">${esc(o[S])}</div>` : "");
    const d = it.steps ? two(it.pain, " pain") + two(it.why) + two(it.d) : two(it.pain || it.d, it.pain ? " pain" : "");
    const t = cat.time !== false ? `<td class="t">${it.min ? `${it.min}${L === "ja" ? "分" : "′"}` : ""}</td>` : "";
    const cs = courses.map(([k]) => `<td class="p c">${it[k] ? yen(it[k]) : ""}</td>`).join("");
    h += `<tr><td class="n"><div class="nm">${nm}${badge}</div>${sn}${d}</td>${t}<td class="p">${price(it, L, u)}</td>${cs}</tr>`;
  }
  return `<table class="${courses.length ? "wide" : ""}">${head}${h}</table>`;
}

function compact(cat, ed) {
  const L = ED[ed].main, S = ED[ed].sub, u = M.ui[L];
  return `<ul class="compact">${cat.items.map(it => `<li><span class="cn">${esc(it.n[L])}${it.n[S] && it.n[S] !== it.n[L] ? `<i>${esc(it.n[S])}</i>` : ""}</span><span class="dots"></span><b>${price(it, L, u)}</b></li>`).join("")}</ul>`;
}

function catBlock(cat, ed) {
  const L = ED[ed].main, S = ED[ed].sub;
  const photos = (cat.photos || []).filter(p => !String(p[0]).startsWith("kids") || true);
  const strip = photos.length > 1 ? `<div class="strip n${Math.min(photos.length, 4)}">${photos.slice(0, 4).map(([k, lab]) => `<figure><img src="${img(k)}" alt=""><figcaption>${esc(lab[L])}</figcaption></figure>`).join("")}</div>` : "";
  const side = photos.length === 1 ? `<figure class="side"><img src="${img(photos[0][0])}" alt=""><figcaption>${esc(photos[0][1][L])}</figcaption></figure>` : "";
  const note = (cat.note && cat.note[L] ? `<p class="note">${esc(cat.note[L]).replace(/\n/g, "<br>")}</p>` : "") + (cat.note && cat.note[S] ? `<p class="note2">${esc(cat.note[S]).replace(/\n/g, "<br>")}</p>` : "");
  return `<section class="cat${side ? " has-side" : ""}${cat.items.length > 3 ? " long" : ""}">
  <header><span class="no">${esc(cat.no)}</span><span class="en">${esc(cat.en)}</span><h3>${esc(cat.t[L])}<em>${esc(cat.t[S] || "")}</em></h3></header>
  ${strip}<div class="body">${side}<div class="list">${cat.compact ? compact(cat, ed) : rows(cat, ed)}</div></div>${note}
</section>`;
}

function opener(g, ed) {
  const L = ED[ed].main, S = ED[ed].sub;
  const promo = g.promo && g.promo[L] ? `<p class="promo">${esc(g.promo[L])}</p>` : "";
  return `<div class="opener">
  <div class="ot"><span class="key">${esc(g.key)}</span><div><span class="oen">${esc(g.en)}</span><h2>${esc(g.t[L])}${g.t[S] ? `<em class="h2s">${esc(g.t[S])}</em>` : ""}</h2><p class="od">${esc(g.d[L])}</p>${g.d[S] ? `<p class="od2">${esc(g.d[S])}</p>` : ""}</div></div>
  <div class="trio">${HERO[g.id].map(k => `<figure><img src="${img(k)}" alt=""></figure>`).join("")}</div>
  <p class="imgnote">${esc(T(ed).photoNote)}</p>${promo}
</div>`;
}

function segment(g, ed) {
  const cats = g.cats.map(id => M.cats.find(c => c.id === id)).filter(Boolean);
  return `<article class="seg" data-seg="${g.key}">${opener(g, ed)}${cats.map(c => catBlock(c, ed)).join("")}</article>`;
}

function setsPage(ed) {
  const L = ED[ed].main, S = ED[ed].sub, u = M.ui[L], s = M.sets;
  return `<article class="seg" data-seg="D"><div class="opener small"><div class="ot"><span class="key">${esc(s.no)}</span><div><span class="oen">${esc(s.en)}</span><h2>${esc(s.t[L])}${s.t[S] ? `<em class="h2s">${esc(s.t[S])}</em>` : ""}</h2><p class="od">${esc(s.note[L])}</p>${s.note[S] ? `<p class="od2">${esc(s.note[S])}</p>` : ""}</div></div></div>
  <div class="sets">${(s.view || s.items.map((_, k) => k)).map(k => s.items[k]).map(it => `<div class="set"><h4>${esc(it.n[L])}</h4>${it.n[S] && it.n[S] !== it.n[L] ? `<span class="sn">${esc(it.n[S])}</span>` : ""}<p>${esc(it.d ? it.d[L] : "")}</p>${it.d && it.d[S] ? `<p class="d2">${esc(it.d[S])}</p>` : ""}<div class="sp">${price(it, L, u)}${it.sum ? `<small class="sum">${esc(u.sum)} ${yen(it.sum)}</small>` : ""}</div></div>`).join("")}</div>
  ${backInfo(ed)}</article>`;
}

function backInfo(ed) {
  return `<div class="info"><div><p class="brand">Yume Beauty Spa &amp; Nail</p><p>〒121-0813 東京都足立区竹の塚1丁目29-11 アーバンステージ</p><p>${esc(T(ed).hours)}</p><p>${esc(T(ed).pay)}</p>${ED[ed].sub !== "ja" ? `<p class="i2">${esc(T2(ed).hours)} / ${esc(T2(ed).pay)}</p>` : ""}${M.student ? `<p class="stu">${esc(M.student.short[ED[ed].main])}</p>${ED[ed].sub !== "ja" ? `<p class="i2">${esc(M.student.short[ED[ed].sub])}</p>` : ""}` : ""}<p>yumebeautyspa.com ・ LINE @534zwthb</p></div>
  <div class="qrs"><figure><img src="../qr-web-poster.svg" alt=""><figcaption>WEB</figcaption></figure><figure><img src="../qr-line.svg" alt=""><figcaption>LINE</figcaption></figure></div></div>`;
}

function openingSheet(ed) {
  const L = ED[ed].main, S = ED[ed].sub, o = M.opening, u = M.ui[L];
  return `<article class="seg opening" data-seg="O"><div class="ob">
  <span class="oen">${esc(o.en)}</span><h2>${esc(o.t[L])}</h2><p class="until">${esc(T(ed).until)}</p>
  <ul class="compact big">${o.items.map(it => `<li><span class="cn">${esc(it.n[L])}${it.n[S] && it.n[S] !== it.n[L] ? `<i>${esc(it.n[S])}</i>` : ""}</span><span class="dots"></span><b>${yen(it.price)}</b></li>`).join("")}</ul>
  <p class="note">${esc(o.cond[L]).replace(/\n/g, "<br>")}</p></div>${backInfo(ed)}</article>`;
}

function cover(ed) {
  const L = ED[ed].main;
  return `<article class="cover"><div class="frame">
  <img class="logo" src="../../assets/img/icon-gold.svg" alt="">
  <p class="name">Yume Beauty Spa &amp; Nail</p><p class="tagline">夢のような、ひとときを。</p>
  <p class="big">${T(ed).menu}</p><p class="cv">${esc(T(ed).cover)}</p>${ED[ed].sub !== "ja" ? `<p class="cv2">${esc(T2(ed).cover)}</p>` : ""}
  <div class="cphotos">${["one", "facial-glow", "hair-legs"].map(k => `<figure><img src="${img(k)}" alt=""></figure>`).join("")}</div>
  <p class="segs">${esc(T(ed).segs)}</p>${ED[ed].sub !== "ja" ? `<p class="segs2">${esc(T2(ed).segs)}</p>` : ""}
  <p class="small">${esc(T(ed).tax)} ・ ${esc(T(ed).img)}</p></div></article>`;
}

const CSS = fs.readFileSync(path.join(OUT, "menu-ban.css"), "utf8");
function page(ed, body, title) {
  const u = M.ui[ED[ed].main];
  return `<!doctype html><html lang="${ED[ed].html}"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>${esc(title)}</title>
<style>${CSS}
@page { @bottom-left { content: "Yume Beauty Spa & Nail　${esc(T(ed).tax)}・${esc(T(ed).img)}"; } @bottom-right { content: counter(page); } }</style></head>
<body class="ed-${ED[ed].main} sub-${ED[ed].sub}">${body}<p class="lead-hidden">${esc(u.lead)}</p></body></html>`;
}

const groups = M.groups;
const builds = [];
for (const ed of Object.keys(ED)) {
  const segs = groups.map(g => [g.key, g.en.toLowerCase().replace(/\s+/g, "-"), segment(g, ed)]);
  const full = cover(ed) + segs.map(s => s[2]).join("") + setsPage(ed);
  builds.push([`yume-menu-ban-${ed}-full`, page(ed, full, "Yume Beauty Spa & Nail – Menu")]);
  for (const [key, slug, html] of segs) builds.push([`yume-menu-ban-${ed}-${key}-${slug}`, page(ed, html + backInfoWrap(ed), "Menu " + key)]);
  builds.push([`yume-menu-ban-${ed}-D-set`, page(ed, setsPage(ed), "Set menu")]);
  builds.push([`yume-menu-ban-${ed}-uu-dai-khai-truong`, page(ed, openingSheet(ed), "Opening offers")]);
}
function backInfoWrap(ed) { return `<div class="tailinfo">${backInfo(ed)}</div>`; }

const chrome = [process.env.CHROME, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome"].find((x) => x && (x === process.env.CHROME || fs.existsSync(x))) || "google-chrome";
for (const [name, html] of builds) {
  const f = path.join(OUT, name + ".html");
  fs.writeFileSync(f, html);
  if (process.argv.includes("--no-pdf")) continue;
  execFileSync(chrome, ["--headless=new", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer", "--allow-file-access-from-files",
    "--virtual-time-budget=8000", `--print-to-pdf=${path.join(OUT, name + ".pdf")}`, pathToFileURL(f).href], { stdio: "ignore" });
  console.log("Đã xuất", name);
}
