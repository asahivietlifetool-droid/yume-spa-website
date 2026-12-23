#!/usr/bin/env node
// Menu đặt bàn (bản in A4, sang trọng, có ảnh mẫu) dựng từ assets/js/menu-data.js – một nguồn giá duy nhất.
//   node tools/menu-ban.mjs            → print/menu-ban/*.html + *.pdf
// Bản in (giám đốc 21/12/2026: "ưu tiên 2 loại: chữ Nhật lớn + Việt nhỏ, chữ Nhật lớn + Anh nhỏ"):
//   "ja-vi" (chữ Nhật lớn + tiếng Việt nhỏ) · "ja" (chữ Nhật lớn + tiếng Anh nhỏ) · "vi" (chữ Việt lớn + tiếng Nhật nhỏ, giữ để nhân viên dùng).
//   Ngôn ngữ nhỏ có ở: tên, tiêu đề nhóm, câu mô tả ngắn (d) và ghi chú từng mục, để khách đọc được điều kiện bằng tiếng của mình.
//   Thứ tự món theo c.view (như trang web).
// Mỗi bản: một quyển đầy đủ + mỗi mảng một tệp (A ネイル, B フェイシャル, C ムダ毛ケア, D セット) + tờ ưu đãi khai trương riêng (có hạn).
// Ảnh: assets/img/menu, assets/img/photos (Unsplash/Pexels, nguồn ở assets/img/photos/CREDITS.md) – luôn ghi "イメージ".
// Các hàm dựng được export cho tools/menu-book.mjs; chỉ chạy dựng khi gọi trực tiếp tệp này.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import os from "node:os";
import { spawn } from "node:child_process";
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
  // bản một ngôn ngữ, chỉ để khách tải trên web (assets/menu)
  "web-ja": { main: "ja", sub: "", html: "ja" },
  "web-vi": { main: "vi", sub: "", html: "vi" },
  "web-en": { main: "en", sub: "", html: "en" },
};
const TXT = {
  ja: { menu: "MENU", cover: "メニュー・料金表", segs: "ネイル ・ フェイシャル ・ ムダ毛ケア", hours: "営業時間 10:00–22:00（最終受付 20:30）", pay: "お支払い：現金・クレジットカード・交通系IC・iD・QUICPay+・PayPayほかQRコード決済（5回・6回コースとプリヴェは、QRコード決済・電子マネー不可）", book: "WEB予約・LINE", img: "写真は当店の施術例・店内です", tax: "表示価格はすべて税込です", course: "コース料金", time: "目安", per: "1回あたり", photoNote: "写真はイメージです", opening: "オープン記念", until: "2027年1月25日まで", page: "ページ", sets: "セットメニュー", ask: "店頭でご案内" },
  vi: { menu: "MENU", cover: "Bảng giá dịch vụ", segs: "Nail · Chăm sóc da mặt · Chăm sóc lông", hours: "Giờ mở cửa 10:00–22:00 (nhận khách cuối 20:30)", pay: "Thanh toán: tiền mặt, thẻ, thẻ IC giao thông, iD, QUICPay+, PayPay và ví QR khác (gói 5–6 lần và Privé không nhận ví QR, tiền điện tử)", book: "Đặt lịch online · LINE", img: "Ảnh: mẫu làm tại tiệm và không gian tiệm", tax: "Giá đã gồm thuế", course: "Giá gói", time: "Thời gian", per: "mỗi lần", photoNote: "Ảnh minh họa", opening: "Ưu đãi khai trương", until: "đến hết 25/1/2027", page: "trang", sets: "Combo", ask: "Tư vấn tại quán" },
  en: { menu: "MENU", cover: "Menu & prices", segs: "Nails · Facials · Hair care", hours: "Open 10:00–22:00 (last booking 20:30)", pay: "Payment: cash, credit card, transit IC, iD, QUICPay+, PayPay and other QR payments (no QR or e-money for 5- and 6-visit courses or Privé)", book: "Web booking · LINE", img: "Photos: work done at our salon and our space", tax: "All prices include tax", course: "Course price", time: "Time", per: "per visit", photoNote: "Photos for illustration", opening: "Grand opening", until: "until 25 January 2027", page: "page", sets: "Set menu", ask: "Ask at the salon" },
};
const T = (ed) => TXT[ED[ed].main], T2 = (ed) => TXT[ED[ed].sub] || {};
// Ảnh mở đầu từng mảng: ảnh thật chụp tại tiệm (21/12/2026, thay ảnh minh họa)
const HERO = {
  "g-nail": ["yume-n-stone", "yume-n-pearl", "yume-n-foot"],
  "g-facial": ["yume-s-mask", "yume-s-scope", "yume-s-facial"],
  "g-hair": ["photos/yume-beds-1600", "yume-s-beds", "photos/yume-lounge-1400"],
};
const COVER = "photos/yume-hero-gold-1016";
// Ảnh: dùng bản JPEG trong print/menu-ban/img (tools/menu-ban-jpg.py) nếu có – PDF nhẹ hơn ~10 lần; không có thì dùng WebP.
const img = (k) => { const f = k.includes("/") ? k : `menu/${k}-720`, b = path.basename(f); return fs.existsSync(path.join(OUT, "img", b + ".jpg")) ? `img/${b}.jpg` : `../../assets/img/${f}.webp`; };
const byCode = (code) => { const [no, k] = code.split("-"), x = M.cats.find((c) => c.no === no); if (!x || !x.items[k - 1]) throw new Error("Không có mã " + code); return x.items[k - 1]; };
// chữ ngôn ngữ phụ (nhỏ hơn, vẫn đậm màu)
const l2 = (o, ed) => { const L = ED[ed].main, S = ED[ed].sub; return S && o && o[S] && o[S] !== o[L] ? `<span class="l2" lang="${ED[ed].sub}">${esc(o[S])}</span>` : ""; };

function price(it, L, u) {
  if (it.soon) return `<span class="tag">${esc(u.soon)}</span>`;
  if (it.free) return `<span class="tag gold">${esc(u.free)}</span>`;
  if (it.ask || it.price == null) return `<span class="tag">${esc(u.ask)}</span>`;
  const p = yen(it.price);
  if (!it.from) return p;
  return L === "ja" ? `${p}<small>〜</small>` : `<small>${esc(u.from)}</small>${p}`;
}

// bảng có cả giá gói: ghi rõ cột đầu là giá 1 lần
const ONE = { ja: "1回料金", vi: "Giá 1 lần", en: "1 visit" };
function rows(cat, ed) {
  const L = ED[ed].main, S = ED[ed].sub, u = M.ui[L], u2 = M.ui[S] || {};
  const courses = cat.courses || [], time = cat.time !== false && cat.items.some((it) => it.min);
  const th = (a, b, c = "") => `<th${c}>${esc(a)}${b ? `<span class="l2">${esc(b)}</span>` : ""}</th>`;
  const head = `<thead><tr><th colspan="2"></th>${time ? th(u.time, u2.time) : ""}${courses.length ? th(ONE[L], ONE[S]) : th(u.price, u2.price)}${courses.map(([k]) => th(u[k], u2[k], ' class="c"')).join("")}</tr></thead>`;
  const pts = (it) => `<div class="pts">${[["pain", it.pain], ["care", it.inc], ["why", it.why]].filter(([, o]) => o).map(([k, o]) => `<b>${esc(u[k])}</b><p>${esc(o[L])}</p>${S ? `<p class="l2" lang="${S}">${esc(o[S])}</p>` : ""}`).join("")}</div>`;
  let h = "";
  // mã món = thứ tự gốc trong menu-data.js (giống web, app nhân viên, LINE), không phụ thuộc thứ tự hiển thị
  for (const k of (cat.view || cat.items.map((_, i) => i)).filter((i) => !cat.items[i].hidden)) {
    const it = cat.items[k];
    if (it.sub) h += `<tr class="sub"><td colspan="${3 + (time ? 1 : 0) + courses.length}"><span>${esc(it.sub[L])}</span>${l2(it.sub, ed)}</td></tr>`;
    h += `<tr${it.pain ? ' class="hp"' : ""}><td class="k"><span class="cd">${cat.no}-${k + 1}</span></td><td class="n"><div class="nm"><b>${esc(it.n[L])}</b>${it.star ? `<span class="star">${esc(u.star)}</span>` : ""}${l2(it.n, ed)}</div>${it.pain ? "" : it.d ? `<div class="d"><b>${esc(it.d[L])}</b>${l2(it.d, ed)}</div>` : ""}</td>`
      + (time ? `<td class="t">${it.min ? it.min + esc(u.min) : ""}</td>` : "") + `<td class="p">${price(it, L, u)}</td>`
      + courses.map(([c]) => `<td class="p c">${it[c] ? yen(it[c]) : "–"}</td>`).join("") + `</tr>` + (it.pain ? `<tr class="pr"><td colspan="${3 + (time ? 1 : 0) + courses.length}">${pts(it)}</td></tr>` : "");
  }
  return `<table>${head}<tbody>${h}</tbody></table>`;
}

function compact(cat, ed) {
  const L = ED[ed].main, u = M.ui[L];
  return `<ul class="compact">${cat.items.map((it, k) => `<li><span class="cd">${cat.no}-${k + 1}</span><span class="cn">${esc(it.n[L])}${l2(it.n, ed)}</span><strong>${price(it, L, u)}</strong></li>`).join("")}</ul>`;
}

// プリヴェ: cùng cách tính với tools/menu-page.mjs (tên, phút, giá lẻ lấy từ món gốc; 35% / 65%)
function programs(cat, ed) {
  const L = ED[ed].main, S = ED[ed].sub, u = M.ui[L], u2 = M.ui[S] || {};
  return cat.items.map((it, k) => {
    const st = it.steps.map((x) => ({ ...x, it: byCode(x.ref) })), n = st.reduce((a, x) => a + x.x, 0), sum = st.reduce((a, x) => a + x.x * x.it.price, 0);
    if (!it.d.ja.includes(yen(sum)) || !it.d.ja.includes(`全${n}回`)) throw new Error(`${cat.no}-${k + 1}: 単品合計 ${yen(sum)} / ${n}回 không khớp d`);
    const p1 = Math.round(it.price * 0.35);
    return `<article class="prog"><div class="ph"><h4><span class="cd">${cat.no}-${k + 1}</span>${esc(it.n[L])}${l2(it.n, ed)}</h4><p class="pp">${yen(it.price)}</p></div>
    <div class="pb"><div class="pts"><b>${esc(u.pain)}</b><p>${esc(it.pain[L])}${l2(it.pain, ed)}</p><b>${esc(u.why)}</b><p>${esc(it.why[L])}${l2(it.why, ed)}</p></div>
    <ul class="st">${st.map((x) => `<li><strong>${x.x}<small>${esc(u.times)}</small></strong><span>${esc(x.it.n[L])}${L === "ja" ? `（${x.it.min}分）` : ` (${x.it.min}${esc(u.min)})`}${l2(x.it.n, ed)}</span></li>`).join("")}</ul></div>
    <div class="pf"><p>${esc(it.d[L])}${l2(it.d, ed)}</p><p class="pay">${esc(u.pay1)} ${yen(p1)} ／ ${esc(u.pay2)} ${yen(it.price - p1)}${S ? `<span class="l2">${esc(u2.pay1)} ${yen(p1)} / ${esc(u2.pay2)} ${yen(it.price - p1)}</span>` : ""}</p></div></article>`;
  }).join("");
}

const br = (t) => esc(t).replace(/\n/g, "<br>");
const notes = (o, ed) => o ? `<div class="notes"><p>${br(o[ED[ed].main])}</p>${ED[ed].sub ? `<p class="l2" lang="${ED[ed].sub}">${br(o[ED[ed].sub])}</p>` : ""}</div>` : "";

function catBlock(cat, ed) {
  const L = ED[ed].main, S = ED[ed].sub, photos = cat.photos || [], prog = cat.items.some((it) => it.steps);
  const cap = (lab) => `<figcaption>${esc(lab[L])}${l2(lab, ed)}</figcaption>`;
  const strip = photos.length > 1 && cat.id !== "facial" ? `<div class="strip${cat.id === "tips" ? " tall" : ""}">${photos.slice(0, 3).map(([k, lab]) => `<figure><img src="${img(k)}" alt="">${cap(lab)}</figure>`).join("")}</div>` : "";
  // ảnh của B1, C1, A5 đã nằm ở dải ảnh đầu mảng; chỉ giữ hình chỉ vùng của キッズ
  const side = cat.id === "kids" && photos[0] ? `<figure><img src="${img(photos[0][0])}" alt="">${cap(photos[0][1])}</figure>` : "";
  const list = prog ? programs(cat, ed) : cat.compact ? compact(cat, ed) : rows(cat, ed);
  return `<section class="cat${cat.items.length > 10 || prog || (cat.items.length > 3 && cat.items.some((it) => it.pain)) ? " long" : ""}">
  <header><span class="no">${esc(cat.no)}</span><h3>${esc(cat.t[L])}${S && cat.t[S] !== cat.t[L] ? `<em>${esc(cat.t[S] || "")}</em>` : ""}</h3></header>
  ${cat.lead ? `<p class="lead">${br(cat.lead[L])}${S ? `<span class="l2">${br(cat.lead[S])}</span>` : ""}</p>` : ""}${strip}<div class="body${side ? " side" : ""}">${side ? `<div>${list}</div>${side}` : list}</div>${notes(cat.note, ed)}
</section>`;
}

function band(key, t, d, ed) {
  const L = ED[ed].main, S = ED[ed].sub;
  return `<div class="ot${t[L].length > 14 ? " lg" : ""}"><span class="key">${esc(key)}</span><div><h2>${esc(t[L])}${S && t[S] !== t[L] ? `<em>${esc(t[S])}</em>` : ""}</h2><p class="od">${esc(d[L])}</p>${S ? `<p class="od2">${esc(d[S])}</p>` : ""}</div></div>`;
}

function opener(g, ed) {
  const L = ED[ed].main;
  return `${band(g.key, g.t, g.d, ed)}
  <div class="trio">${HERO[g.id].map((k) => `<figure><img src="${img(k)}" alt=""></figure>`).join("")}</div>${g.promo && g.promo[L] ? `<p class="promo">${esc(g.promo[L])}${l2(g.promo, ed)}</p>` : ""}`;
}

function segment(g, ed, tail = "") {
  const cats = g.cats.map((id) => M.cats.find((c) => c.id === id)).filter(Boolean);
  return `<article class="seg" data-seg="${g.key}">${opener(g, ed)}${cats.map((c) => catBlock(c, ed)).join("")}${tail}</article>`;
}

function setsPage(ed) {
  const L = ED[ed].main, S = ED[ed].sub, u = M.ui[L], u2 = M.ui[S] || {}, s = M.sets;
  return `<article class="seg" data-seg="D">${band(s.no, s.t, s.note, ed)}
  <div class="sets">${(s.view || s.items.map((_, k) => k)).filter((k) => !s.items[k].hidden).map((k) => [s.items[k], k]).map(([it, k]) => `<div class="set"><h4><span class="cd">${s.no}-${k + 1}</span>${esc(it.n.ja)}</h4><p class="sb">${esc(it.d[L])}${l2(it.d, ed)}</p><div class="sp">${it.sum ? `<span class="sum">${esc(u.sum)} ${yen(it.sum)}${S ? `<span class="l2">${esc(u2.sum)} ${yen(it.sum)}</span>` : ""}</span>` : "<span></span>"}<span>${price(it, L, u)}</span></div></div>`).join("")}</div>
  ${backInfo(ed)}</article>`;
}

function backInfo(ed) {
  const t = T(ed), t2 = T2(ed), L = ED[ed].main;
  return `<div class="info"><div><p class="brand">Yume Beauty Spa &amp; Nail</p><p>〒121-0813 東京都足立区竹の塚1丁目29-11 アーバンステージ</p><p class="hr">${esc(t.hours)}</p>${t2.hours ? `<p class="l2">${esc(t2.hours)}</p>` : ""}<p>${esc(t.pay)}</p>${t2.pay ? `<p class="l2">${esc(t2.pay)}</p>` : ""}${M.student ? `<p class="stu">${esc(M.student.short[L])}</p>${ED[ed].sub ? `<p>${l2(M.student.short, ed)}</p>` : ""}` : ""}<p>yumebeautyspa.com ・ LINE @534zwthb</p></div>
  <div class="qrs"><figure><img src="../qr-web-poster.svg" alt=""><figcaption>WEB</figcaption></figure><figure><img src="../qr-line.svg" alt=""><figcaption>LINE</figcaption></figure></div></div>`;
}

function openingSheet(ed) {
  const L = ED[ed].main, S = ED[ed].sub, o = M.opening;
  return `<article class="seg opening" data-seg="O"><div class="oh"><p class="oen">${esc(o.en)}</p><h2>${esc(o.t[L])}${l2(o.t, ed)}</h2><p class="until">${esc(T(ed).until)}</p></div>
  <ul class="compact">${o.items.map((it) => `<li><span class="cn">${esc(it.n[L])}${l2(it.n, ed)}</span><strong>${yen(it.price)}</strong></li>`).join("")}</ul>
  ${notes(o.cond, ed)}${backInfo(ed)}</article>`;
}

function cover(ed) {
  const L = ED[ed].main, S = ED[ed].sub, seg = [...M.groups.map((g) => [g.key, g.t]), [M.sets.no, M.sets.nav]];
  return `<article class="cover"><img class="logo" src="../../assets/img/icon-gold.svg" alt=""><p class="name">Yume Beauty Spa &amp; Nail</p>
  <img class="shot" src="${img(COVER)}" alt=""><p class="big">MENU</p><p class="cv">${esc(T(ed).cover)}</p>${T2(ed).cover ? `<p class="cv2">${esc(T2(ed).cover)}</p>` : ""}
  <ul class="segs">${seg.map(([k, t]) => `<li><b>${esc(k)}</b>${esc(t[L])}${l2(t, ed)}</li>`).join("")}</ul></article>`;
}

const CSS = fs.readFileSync(path.join(OUT, "menu-ban.css"), "utf8");
// cụm không được cắt đôi khi xuống dòng
const nb = (h) => h.replace(/(?:\d+〜)?\d+か月|うるおい|仕上がり/g, '<i class="nb">$&</i>');
function page(ed, body, title) {
  const L = ED[ed].main, foot = `Yume Beauty Spa & Nail　${T(ed).tax}・${T(ed).img}`;
  const heads = [...M.groups.map((g) => [g.key, g.t]), ["D", M.sets.nav], ["O", M.opening.t]].map(([k, t]) => `@page s${k} { @top-right { content: "${k === "O" ? "" : k + "　"}${t[L].replace(/"/g, "")}"; } } .seg[data-seg="${k}"] { page: s${k}; }`).join("\n");
  return `<!doctype html><html lang="${ED[ed].html}"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>${esc(title)}</title>
<style>${CSS}
@page { @bottom-left { content: "${foot}"; } @bottom-right { content: counter(page); } }
@page bia { @bottom-left { content: none; } @bottom-right { content: none; } }
${heads}</style></head>
<body class="ed-${L}${L === "ja" ? "" : " ed-lat"}${ED[ed].sub ? "" : " solo"}">${nb(body)}<p class="lead-hidden">${esc(M.ui[L].lead)}</p></body></html>`;
}

// tools/menu-book.mjs (quyển menu kẹp 8.5×11 inch) dùng lại các hàm dựng ở trên
export { M, ED, TXT, T, T2, esc, yen, l2, img, price, rows, compact, programs, catBlock, band, setsPage, backInfo, notes, br, nb, byCode, OUT };
const MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
const groups = M.groups;
const builds = [];
if (MAIN) for (const ed of Object.keys(ED)) {
  const segs = groups.map(g => [g.key, g.en.toLowerCase().replace(/\s+/g, "-"), segment(g, ed)]);
  const full = cover(ed) + segs.map(s => s[2]).join("") + setsPage(ed);
  // PDF khách tải trên web: cùng mẫu với menu để bàn + tờ ưu đãi khai trương ở cuối (bỏ sau 25/1/2027)
  const web = { "ja-vi": "ja-vi", ja: "ja-en", "web-ja": "ja", "web-vi": "vi", "web-en": "en" }[ed];
  if (web) builds.push([`web-${web}`, page(ed, full + openingSheet(ed), "Yume Beauty Spa & Nail – Menu"), path.join(ROOT, "assets/menu", `yume-spa-menu-${web}.pdf`)]);
  if (!ED[ed].sub) continue;
  builds.push([`yume-menu-ban-${ed}-full`, page(ed, full, "Yume Beauty Spa & Nail – Menu")]);
  for (const g of groups) builds.push([`yume-menu-ban-${ed}-${g.key}-${g.en.toLowerCase().replace(/\s+/g, "-")}`, page(ed, segment(g, ed, backInfo(ed)), "Menu " + g.key)]);
  builds.push([`yume-menu-ban-${ed}-D-set`, page(ed, setsPage(ed), "Set menu")]);
  builds.push([`yume-menu-ban-${ed}-uu-dai-khai-truong`, page(ed, openingSheet(ed), "Opening offers")]);
}

if (MAIN) {
const chrome = [process.env.CHROME, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome"].find((x) => x && (x === process.env.CHROME || fs.existsSync(x))) || "google-chrome";
const only = (process.argv.find((a) => a.startsWith("--only=")) || "").slice(7);
const jobs = builds.filter(([n]) => !only || n.includes(only));
const html = (n) => path.join(OUT, n + ".html");
for (const [name, h] of jobs) fs.writeFileSync(html(name), h);
if (!process.argv.includes("--no-pdf")) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "menu-ban-"));
  const run = ([name, , dest], k) => new Promise((ok, bad) => {
    const out = dest || path.join(OUT, name + ".pdf"), t0 = Date.now();
    spawn(chrome, ["--headless=new", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer", "--allow-file-access-from-files", `--user-data-dir=${path.join(tmp, String(k))}`,
      "--virtual-time-budget=8000", `--print-to-pdf=${out}`, pathToFileURL(path.join(OUT, name + ".html")).href], { stdio: "ignore" })
      .on("error", bad).on("exit", (c) => c || !fs.existsSync(out) || fs.statSync(out).mtimeMs < t0 - 1000 ? bad(new Error("Không xuất được " + name)) : ok(console.log("Đã xuất", name)));
  });
  const q = [...jobs];
  await Promise.all([0, 1, 2].map(async (k) => { while (q.length) await run(q.shift(), k); }));
  for (const [name, , dest] of jobs) if (dest) fs.rmSync(html(name)); // HTML trung gian của bản web, không giữ
  fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
}
