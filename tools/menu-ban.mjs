#!/usr/bin/env node
// Menu đặt bàn (bản in A4, sang trọng, có ảnh mẫu) dựng từ assets/js/menu-data.js – một nguồn giá duy nhất.
//   node tools/menu-ban.mjs            → print/menu-ban/*.html + *.pdf
// Hai bản: "ja" (chữ Nhật lớn + tên tiếng Anh nhỏ, cho khách Nhật và khách quốc tế) và "vi" (chữ Việt lớn + tên tiếng Nhật nhỏ).
// Mỗi bản: một quyển đầy đủ + mỗi mảng một tệp (A ネイル, B フェイシャル, C ムダ毛ケア, D セット) + tờ ưu đãi khai trương riêng (có hạn).
// Ảnh: assets/img/menu, assets/img/photos (Unsplash/Pexels, nguồn ở assets/img/photos/CREDITS.md) – luôn ghi "イメージ".
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "print/menu-ban");
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/js/menu-data.js"), "utf8"), ctx);
const M = ctx.window.YUME_MENU;
const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const yen = n => "¥" + Number(n).toLocaleString("en-US");

const ED = {
  ja: { main: "ja", sub: "en", html: "ja" },
  vi: { main: "vi", sub: "ja", html: "vi" },
};
const TXT = {
  ja: { menu: "MENU", cover: "メニュー・料金表", segs: "ネイル ・ フェイシャル ・ ムダ毛ケア", hours: "営業時間 10:00–22:00（最終受付 20:30）", pay: "お支払い：現金・クレジットカード・交通系IC・iD・QUICPay+・PayPayほかQRコード決済", book: "WEB予約・LINE", img: "写真はすべてイメージです", tax: "表示価格はすべて税込です", course: "コース料金", time: "目安", per: "1回あたり", photoNote: "写真はイメージです", opening: "オープン記念", until: "2027年1月25日まで", page: "ページ", sets: "セットメニュー", ask: "店頭でご案内" },
  vi: { menu: "MENU", cover: "Bảng giá dịch vụ", segs: "Nail · Chăm sóc da mặt · Chăm sóc lông", hours: "Giờ mở cửa 10:00–22:00 (nhận khách cuối 20:30)", pay: "Thanh toán: tiền mặt, thẻ, thẻ IC giao thông, iD, QUICPay+, PayPay và ví QR khác", book: "Đặt lịch online · LINE", img: "Tất cả là ảnh minh họa", tax: "Giá đã gồm thuế", course: "Giá gói", time: "Thời gian", per: "mỗi lần", photoNote: "Ảnh minh họa", opening: "Ưu đãi khai trương", until: "đến hết 25/1/2027", page: "trang", sets: "Combo", ask: "Tư vấn tại quán" },
};
// Ảnh mở đầu từng mảng (3 ảnh dọc 4:5)
const HERO = {
  "g-nail": ["trend", "premium", "foot"],
  "g-facial": ["facial-mask", "facial-glow", "facial-scope"],
  "g-hair": ["hair-set", "hair-legs", "hair-back"],
};
const img = k => `../../assets/img/menu/${k}-720.webp`;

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
  const head = `<tr class="th"><th></th>${cat.time !== false ? `<th class="t">${esc(TXT[ed].time)}</th>` : ""}<th class="p">${esc(u.price)}</th>${courses.map(([k]) => `<th class="p c">${esc(u[k])}</th>`).join("")}</tr>`;
  for (const it of cat.items) {
    if (it.sub) {
      lastSub = it.sub;
      const span = 2 + (cat.time !== false ? 1 : 0) + courses.length;
      h += `<tr class="sub"><td colspan="${span}">${it.simg ? `<img src="${img(it.simg).replace("-720", "-360")}" alt="">` : ""}<span>${esc(it.sub[L])}</span><em>${esc(it.sub[S] || "")}</em></td></tr>`;
    }
    const nm = esc(it.n[L]), sn = it.n[S] && it.n[S] !== it.n[L] ? `<span class="sn">${esc(it.n[S])}</span>` : "";
    const badge = it.star ? `<span class="star">${esc(u.star)}</span>` : it.top ? `<span class="star">★</span>` : "";
    const d = it.d && it.d[L] ? `<div class="d">${esc(it.d[L])}</div>` : "";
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
  const note = cat.note && cat.note[L] ? `<p class="note">${esc(cat.note[L])}</p>` : "";
  return `<section class="cat${side ? " has-side" : ""}${cat.items.length > 3 ? " long" : ""}">
  <header><span class="no">${esc(cat.no)}</span><span class="en">${esc(cat.en)}</span><h3>${esc(cat.t[L])}<em>${esc(cat.t[S] || "")}</em></h3></header>
  ${strip}<div class="body">${side}<div class="list">${cat.compact ? compact(cat, ed) : rows(cat, ed)}</div></div>${note}
</section>`;
}

function opener(g, ed) {
  const L = ED[ed].main, S = ED[ed].sub;
  const promo = g.promo && g.promo[L] ? `<p class="promo">${esc(g.promo[L])}</p>` : "";
  return `<div class="opener">
  <div class="ot"><span class="key">${esc(g.key)}</span><div><span class="oen">${esc(g.en)}</span><h2>${esc(g.t[L])}</h2><p class="od">${esc(g.d[L])}</p></div></div>
  <div class="trio">${HERO[g.id].map(k => `<figure><img src="${img(k)}" alt=""></figure>`).join("")}</div>
  <p class="imgnote">${esc(TXT[ed].photoNote)}</p>${promo}
</div>`;
}

function segment(g, ed) {
  const cats = g.cats.map(id => M.cats.find(c => c.id === id)).filter(Boolean);
  return `<article class="seg" data-seg="${g.key}">${opener(g, ed)}${cats.map(c => catBlock(c, ed)).join("")}</article>`;
}

function setsPage(ed) {
  const L = ED[ed].main, S = ED[ed].sub, u = M.ui[L], s = M.sets;
  return `<article class="seg" data-seg="D"><div class="opener small"><div class="ot"><span class="key">${esc(s.no)}</span><div><span class="oen">${esc(s.en)}</span><h2>${esc(s.t[L])}</h2><p class="od">${esc(s.note[L])}</p></div></div></div>
  <div class="sets">${s.items.map(it => `<div class="set"><h4>${esc(it.n[L])}</h4>${it.n[S] && it.n[S] !== it.n[L] ? `<span class="sn">${esc(it.n[S])}</span>` : ""}<p>${esc(it.d ? it.d[L] : "")}</p><div class="sp">${price(it, L, u)}${it.sum ? `<small class="sum">${esc(u.sum)} ${yen(it.sum)}</small>` : ""}</div></div>`).join("")}</div>
  ${backInfo(ed)}</article>`;
}

function backInfo(ed) {
  return `<div class="info"><div><p class="brand">Yume Beauty Spa &amp; Nail</p><p>〒121-0813 東京都足立区竹の塚1丁目29-11 アーバンステージ</p><p>${esc(TXT[ed].hours)}</p><p>${esc(TXT[ed].pay)}</p><p>yumebeautyspa.com ・ LINE @534zwthb</p></div>
  <div class="qrs"><figure><img src="../qr-web-poster.svg" alt=""><figcaption>WEB</figcaption></figure><figure><img src="../qr-line.svg" alt=""><figcaption>LINE</figcaption></figure></div></div>`;
}

function openingSheet(ed) {
  const L = ED[ed].main, S = ED[ed].sub, o = M.opening, u = M.ui[L];
  return `<article class="seg opening" data-seg="O"><div class="ob">
  <span class="oen">${esc(o.en)}</span><h2>${esc(o.t[L])}</h2><p class="until">${esc(TXT[ed].until)}</p>
  <ul class="compact big">${o.items.map(it => `<li><span class="cn">${esc(it.n[L])}${it.n[S] && it.n[S] !== it.n[L] ? `<i>${esc(it.n[S])}</i>` : ""}</span><span class="dots"></span><b>${yen(it.price)}</b></li>`).join("")}</ul>
  <p class="note">${esc(o.cond[L])}</p></div>${backInfo(ed)}</article>`;
}

function cover(ed) {
  const L = ED[ed].main;
  return `<article class="cover"><div class="frame">
  <img class="logo" src="../../assets/img/icon-gold.svg" alt="">
  <p class="name">Yume Beauty Spa &amp; Nail</p><p class="tagline">夢のような、ひとときを。</p>
  <p class="big">${TXT[ed].menu}</p><p class="cv">${esc(TXT[ed].cover)}</p>
  <div class="cphotos">${["one", "facial-glow", "hair-legs"].map(k => `<figure><img src="${img(k)}" alt=""></figure>`).join("")}</div>
  <p class="segs">${esc(TXT[ed].segs)}</p>
  <p class="small">${esc(TXT[ed].tax)} ・ ${esc(TXT[ed].img)}</p></div></article>`;
}

const CSS = fs.readFileSync(path.join(OUT, "menu-ban.css"), "utf8");
function page(ed, body, title) {
  const u = M.ui[ED[ed].main];
  return `<!doctype html><html lang="${ED[ed].html}"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>${esc(title)}</title>
<style>${CSS}
@page { @bottom-left { content: "Yume Beauty Spa & Nail　${esc(TXT[ed].tax)}・${esc(TXT[ed].img)}"; } @bottom-right { content: counter(page); } }</style></head>
<body class="ed-${ed}">${body}<p class="lead-hidden">${esc(u.lead)}</p></body></html>`;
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

const chrome = process.env.CHROME || "google-chrome";
for (const [name, html] of builds) {
  const f = path.join(OUT, name + ".html");
  fs.writeFileSync(f, html);
  if (process.argv.includes("--no-pdf")) continue;
  execFileSync(chrome, ["--headless=new", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer", "--allow-file-access-from-files",
    "--virtual-time-budget=8000", `--print-to-pdf=${path.join(OUT, name + ".pdf")}`, "file://" + f], { stdio: "ignore" });
  console.log("Đã xuất", name);
}
