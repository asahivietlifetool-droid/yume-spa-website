#!/usr/bin/env node
// Quyển menu kẹp nhựa 8.5×11 inch (Letter 215.9×279.4 mm), 6 trang / 12 mặt, gói 2 quyển (giám đốc 22/12/2026:
// "tạo file phù hợp để in cho vào đây, có cả phần bìa đẹp; không được tự ý thay đổi logo, tên hay thông tin menu";
// sau đó: "làm 2 file riêng: tiếng Nhật và song ngữ Anh Việt. Chưa mở bán cũng thêm vào luôn, tôi sẽ tự note vào menu").
//   node tools/menu-book.mjs        → print/menu-ban/yume-menu-book-{ja,en-vi}.pdf (+ .html) và tờ ưu đãi có hạn cùng khổ
// Mọi tên, giá, thời gian, điều kiện lấy từ assets/js/menu-data.js qua các hàm của tools/menu-ban.mjs (không gõ tay).
// Mỗi mặt một tờ in một mặt: bìa trước, 10 mặt trong (số trang 1–10), bìa sau (combo + thông tin + QR).
// Công cụ đo từng mặt trong Chrome: mặt nào tràn, hoặc quyển không đúng 12 mặt, thì báo lỗi, không xuất PDF.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";
import { M, ED, T, T2, esc, yen, l2, img, price, rows, compact, programs, notes, br, nb, OUT } from "./menu-ban.mjs";

// bản song ngữ Anh (chính) + Việt (nhỏ); bản tiếng Nhật dùng "web-ja" (một ngôn ngữ) của menu-ban.mjs
ED["en-vi"] = { main: "en", sub: "vi", html: "en" };

const byId = (id) => M.cats.find((c) => c.id === id);
const day = (s) => new Date(s + "T23:59:59+09:00");
const MC = byId("model");
const OPEN_END = "2027-01-25";

// Một nhóm món; slice = phần của c.view (chia một nhóm dài sang 2 mặt), cont = phần tiếp theo
function blk(id, ed, o = {}) {
  const c = byId(id), L = ED[ed].main, S = ED[ed].sub;
  const view = (c.view || c.items.map((_, i) => i)).filter((i) => !c.items[i].hidden);
  const cat = o.slice ? { ...c, view: view.slice(...o.slice) } : c;
  const last = !o.slice || o.slice[1] == null || o.slice[1] >= view.length;
  const ph = o.photos && c.photos && c.photos.length ? `<div class="strip n${Math.min(3, c.photos.length)}">${c.photos.slice(0, 3).map(([k, lab]) => `<figure><img src="${img(k)}" alt=""><figcaption>${esc(lab[L])}${l2(lab, ed)}</figcaption></figure>`).join("")}</div>` : "";
  const list = c.items.some((it) => it.steps) ? programs(c, ed) : c.compact ? compact(c, ed) : rows(cat, ed);
  return `<section class="cat${o.cont ? " cont" : ""}"><header><span class="no">${esc(c.no)}</span><h3>${esc(c.t[L])}${S && c.t[S] !== c.t[L] ? `<em>${esc(c.t[S])}</em>` : ""}</h3></header>
  ${c.lead && !o.cont ? `<p class="lead"><span class="l1">${br(c.lead[L])}</span>${S ? `<span class="l2">${br(c.lead[S])}</span>` : ""}</p>` : ""}${ph}${list}${last && o.note !== false ? notes(c.note, ed) : ""}</section>`;
}

// Băng mở đầu mảng A/B/C (chữ từ M.groups)
function bandG(key, ed) {
  const g = M.groups.find((x) => x.key === key), L = ED[ed].main, S = ED[ed].sub;
  return `<div class="ot"><span class="key">${esc(key)}</span><div><h2>${esc(g.t[L])}${S && g.t[S] !== g.t[L] ? `<em>${esc(g.t[S])}</em>` : ""}</h2><p class="od">${esc(g.d[L])}</p>${S ? `<p class="od2">${esc(g.d[S])}</p>` : ""}</div></div>${g.promo && g.promo[L] ? `<p class="promo">${esc(g.promo[L])}${l2(g.promo, ed)}</p>` : ""}`;
}
const cols = (a, b) => `<div class="cols"><div>${a}</div><div>${b}</div></div>`;

// 10 mặt trong của từng bản: [mảng, nội dung] – chia theo số đo thật (bản Anh–Việt dài hơn bản Nhật)
const A3 = [
  ["A", (ed) => bandG("A", ed) + cols(blk("hand", ed) + blk("custom", ed), blk("fixed", ed, { photos: true }))],
  ["A", (ed) => cols(blk("tips", ed) + blk("care", ed), blk("foot", ed) + blk("offonly", ed))],
  ["A", (ed) => blk("addon", ed) + blk("off", ed)],
];
const PLANS = {
  "web-ja": [...A3,
    ["B", (ed) => bandG("B", ed) + blk("facial", ed)],
    ["B", (ed) => blk("special", ed, { slice: [0, 7] })],
    ["B", (ed) => blk("special", ed, { slice: [7], cont: true }) + blk("mens", ed)],
    ["B", (ed) => blk("program", ed)],
    ["C", (ed) => bandG("C", ed) + blk("light", ed, { slice: [0, 15] })],
    ["C", (ed) => blk("light", ed, { slice: [15], cont: true }) + blk("kids", ed)],
    ["C", (ed) => blk("menlight", ed)],
  ],
  "en-vi": [
    // bản Anh–Việt dài hơn: móng dồn 2 cột cho khít (mặt 1: tay, chăm sóc | mẫu cố định, mẫu riêng; mặt 2: nối, chân | chỉ tháo, tháo khi làm mới),
    // mặt 3: tùy chọn rồi mở đầu mảng B ngay bên dưới
    ["A", (ed) => bandG("A", ed) + cols(blk("hand", ed) + blk("care", ed), blk("fixed", ed, { photos: true }) + blk("custom", ed))],
    ["A", (ed) => cols(blk("tips", ed) + blk("foot", ed), blk("offonly", ed) + blk("off", ed))],
    ["AB", (ed) => blk("addon", ed) + bandG("B", ed) + blk("facial", ed, { slice: [0, 2] })],
    ["B", (ed) => blk("facial", ed, { slice: [2], cont: true }) + blk("special", ed, { slice: [0, 1] })],
    ["B", (ed) => blk("special", ed, { slice: [1, 8], cont: true })],
    ["B", (ed) => blk("special", ed, { slice: [8], cont: true }) + blk("mens", ed)],
    ["B", (ed) => blk("program", ed)],
    ["C", (ed) => bandG("C", ed) + blk("light", ed, { slice: [0, 15] })],
    ["C", (ed) => blk("light", ed, { slice: [15], cont: true }) + blk("kids", ed)],
    ["C", (ed) => blk("menlight", ed)],
  ],
};

function footer(ed, n) {
  const t = T(ed);
  return `<footer class="pf"><span>Yume Beauty Spa &amp; Nail　${esc(t.tax)}・${esc(t.img)}</span><b>${n}</b></footer>`;
}

// Bìa trước: khung đen lùi vào trong (máy in văn phòng có lề trắng vẫn đẹp), logo và tên giữ nguyên như menu để bàn
function cover(ed) {
  const L = ED[ed].main, S = ED[ed].sub, t = T(ed), t2 = T2(ed);
  const pages = (k) => { const p = PLANS[ed].map(([s], i) => s.includes(k) ? i + 1 : 0).filter(Boolean); return p.length ? (p[0] === p[p.length - 1] ? `P.${p[0]}` : `P.${p[0]}–${p[p.length - 1]}`) : ""; };
  const BACK = { ja: "裏表紙", vi: "Bìa sau", en: "Back cover" };
  const idx = [...M.groups.map((g) => [g.key, g.t, pages(g.key)]), [M.sets.no, M.sets.nav, BACK[L]]];
  return `<section class="pg bia"><div class="frame"><img class="logo" src="../../assets/img/icon-gold.svg" alt=""><p class="name">Yume Beauty Spa &amp; Nail</p>
  <p class="big">MENU</p><p class="cv">${esc(t.cover)}</p>${t2.cover ? `<p class="cv2">${esc(t2.cover)}</p>` : ""}
  <ul class="segs">${idx.map(([k, tt, p]) => `<li><b>${esc(k)}</b><span>${esc(tt[L])}</span>${l2(tt, ed)}<i>${p}</i></li>`).join("")}</ul></div></section>`;
}

// D Combo ở bìa sau – dùng thẻ như menu để bàn
function setsBlock(ed) {
  const L = ED[ed].main, S = ED[ed].sub, u = M.ui[L], u2 = M.ui[S] || {}, s = M.sets;
  return `<section class="cat sets-b"><header><span class="no">${esc(s.no)}</span><h3>${esc(s.t[L])}${S && s.t[S] !== s.t[L] ? `<em>${esc(s.t[S])}</em>` : ""}</h3></header>
  <div class="sets">${(s.view || s.items.map((_, k) => k)).filter((k) => !s.items[k].hidden).map((k) => [s.items[k], k]).map(([it, k]) => `<div class="set"><h4><span class="cd">${s.no}-${k + 1}</span>${esc(it.n.ja)}</h4><p class="sb">${esc(it.d[L])}${l2(it.d, ed)}</p><div class="sp">${it.sum ? `<span class="sum">${esc(u.sum)} ${yen(it.sum)}${S ? `<span class="l2">${esc(u2.sum)} ${yen(it.sum)}</span>` : ""}</span>` : "<span></span>"}<span>${price(it, L, u)}</span></div></div>`).join("")}</div>
  <p class="setnote">${esc(s.note[L])}${l2(s.note, ed)}</p></section>`;
}

// Ưu đãi có hạn (bìa sau)
function openingBox(ed) {
  const L = ED[ed].main, o = M.opening;
  return `<section class="offer"><h3><small>${esc(o.en)}</small>${esc(o.t[L])}${l2(o.t, ed)}</h3>
  <ul class="compact">${o.items.map((it) => `<li><span class="cn">${esc(it.n[L])}${l2(it.n, ed)}</span><strong>${yen(it.price)}</strong></li>`).join("")}</ul>${notes(o.cond, ed)}</section>`;
}
function modelBox(ed) {
  const L = ED[ed].main, S = ED[ed].sub, u = M.ui[L];
  const cond = [MC.scope, MC.tipNote, ...MC.cond, MC.book];
  return `<section class="offer"><h3><small>${esc(MC.no)}</small>${esc(MC.title[L])}${l2(MC.title, ed)}</h3><p class="per">${esc(MC.periodText[L])}${l2(MC.periodText, ed)}</p>
  <ul class="compact">${MC.items.map((it, i) => `<li><span class="cd">${MC.no}-${i + 1}</span><span class="cn">${esc((it.s || it.n)[L])}${l2(it.s || it.n, ed)}${it.dur ? `<small>${esc(it.dur[L])}</small>` : ""}</span><strong>${price(it, L, u)}</strong></li>`).join("")}</ul>
  <div class="notes"><p>${cond.map((x) => esc(x[L])).join("<br>")}</p>${S ? `<p class="l2" lang="${S}">${cond.map((x) => esc(x[S])).join("<br>")}</p>` : ""}</div></section>`;
}
function info(ed) {
  const t = T(ed), t2 = T2(ed), L = ED[ed].main;
  return `<div class="info"><div><p class="brand">Yume Beauty Spa &amp; Nail</p><p>〒121-0813 東京都足立区竹の塚1丁目29-11 アーバンステージ</p><p class="hr">${esc(t.hours)}</p>${t2.hours ? `<p class="l2">${esc(t2.hours)}</p>` : ""}<p>${esc(t.pay)}</p>${t2.pay ? `<p class="l2">${esc(t2.pay)}</p>` : ""}${M.student ? `<p class="stu">${esc(M.student.short[L])}</p>${ED[ed].sub ? `<p>${l2(M.student.short, ed)}</p>` : ""}` : ""}<p class="url">yumebeautyspa.com ・ LINE @534zwthb</p></div>
  <div class="qrs"><figure><img src="../qr-web-poster.svg" alt=""><figcaption>WEB</figcaption></figure><figure><img src="../qr-line.svg" alt=""><figcaption>LINE</figcaption></figure></div></div>`;
}
// bìa sau: combo + thông tin tiệm + QR (không đổi theo ngày)
const back = (ed) => `<section class="pg sau"><div class="pin">${setsBlock(ed)}${info(ed)}</div></section>`;
// tờ ưu đãi có hạn, cùng khổ Letter (tờ rời đặt quầy, hoặc tạm kẹp đè bìa sau): đến 25/1 có ưu đãi khai trương, đến 18/2 có tuyển mẫu nail
function offerSheet(ed, when) {
  const open = when <= day(OPEN_END), model = when <= day(MC.period[1]);
  if (!open && !model) return "";
  const t = T(ed), t2 = T2(ed);
  const strip = `<div class="qline"><div><p class="brand">Yume Beauty Spa &amp; Nail</p><p>〒121-0813 東京都足立区竹の塚1丁目29-11 アーバンステージ</p><p class="hr">${esc(t.hours)}</p>${t2.hours ? `<p class="l2">${esc(t2.hours)}</p>` : ""}<p class="url">yumebeautyspa.com ・ LINE @534zwthb</p></div>
  <div class="qrs"><figure><img src="../qr-web-poster.svg" alt=""><figcaption>WEB</figcaption></figure><figure><img src="../qr-line.svg" alt=""><figcaption>LINE</figcaption></figure></div></div>`;
  return `<section class="pg sau uu"><div class="pin"><div class="offers">${open ? openingBox(ed) : ""}${model ? modelBox(ed) : ""}</div>${strip}</div></section>`;
}

const CSS = fs.readFileSync(path.join(OUT, "menu-ban.css"), "utf8") + fs.readFileSync(path.join(OUT, "menu-book.css"), "utf8");
function doc(ed, body, title) {
  const L = ED[ed].main;
  return `<!doctype html><html lang="${ED[ed].html}"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>${esc(title)}</title><style>${CSS}</style></head>
<body class="book ed-${L}${L === "ja" ? "" : " ed-lat"}${ED[ed].sub ? "" : " solo"}">${nb(body)}</body></html>`;
}
function book(ed) {
  const inner = PLANS[ed].map(([g, f], i) => {
    const n = i + 1, side = n % 2 ? "l" : "r"; // mặt 1 là trang trái của cặp đầu (sau bìa trước)
    return `<section class="pg in ${side} g${g}"><div class="pin">${f(ed)}</div>${footer(ed, n)}</section>`;
  }).join("");
  return cover(ed) + inner + back(ed);
}

const EDS = [["web-ja", "ja"], ["en-vi", "en-vi"]];
const today = new Date();
const jobs = [];
for (const [ed, name] of EDS) {
  jobs.push([`yume-menu-book-${name}`, doc(ed, book(ed), "Yume Beauty Spa & Nail – Menu book")]);
  const uu = offerSheet(ed, today);
  if (uu) jobs.push([`yume-menu-book-${name}-uu-dai-co-han`, doc(ed, uu, "Limited-time offers")]);
  // bản dùng sau khi hết ưu đãi khai trương (26/1/2027 → 18/2/2027: chỉ còn tuyển mẫu nail)
  const uu2 = today <= day(OPEN_END) ? offerSheet(ed, day("2027-01-26")) : "";
  if (uu2) jobs.push([`yume-menu-book-${name}-uu-dai-tu-2027-01-26`, doc(ed, uu2, "Limited-time offers")]);
}
for (const [n, h] of jobs) fs.writeFileSync(path.join(OUT, n + ".html"), h);

// ---- Chrome: đo tràn từng mặt rồi in PDF (DevTools Protocol, như tools/menu-pdf-chrome.mjs)
const CHROME = [process.env.CHROME, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  path.join(process.env.LOCALAPPDATA || "", "Google/Chrome/Application/chrome.exe"), "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome"].find((p) => p && fs.existsSync(p));
if (!CHROME) throw new Error("Không tìm thấy Chrome – đặt biến môi trường CHROME");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9300 + Math.floor(Math.random() * 600);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "yume-book-"));
const chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "--allow-file-access-from-files",
  "--no-first-run", "--no-default-browser-check", "--disable-gpu", "about:blank"], { stdio: "ignore" });
let targets;
for (let i = 0; i < 75 && !targets; i++) { try { const r = await fetch(`http://127.0.0.1:${port}/json/list`); if (r.ok) targets = await r.json(); } catch { await sleep(200); } }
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
let bad = 0;
try {
  await send("Page.enable");
  await send("Emulation.setEmulatedMedia", { media: "print" });
  for (const [n] of jobs) {
    const loaded = once("Page.loadEventFired");
    await send("Page.navigate", { url: pathToFileURL(path.join(OUT, n + ".html")).href });
    await loaded;
    await evaluate("document.fonts.ready.then(() => true)");
    await sleep(600);
    // mặt nào nội dung cao hơn khung → báo số mm tràn (1mm = 3.78px)
    const over = await evaluate(`[...document.querySelectorAll('.pg')].map((p, i) => { const b = p.querySelector('.pin') || p.querySelector('.frame'), r = b.getBoundingClientRect();
      const bottom = Math.max(r.top, ...[...b.querySelectorAll('*')].map((e) => e.getBoundingClientRect().bottom));
      return [i + 1, Math.round((bottom - r.bottom) / 3.78)]; })`);
    const o = over.filter(([, d]) => d > 0);
    if (!n.includes("uu-dai") && over.length !== 12) { o.push([`tổng ${over.length} mặt (bìa nhựa có 12)`, 0]); }
    console.log(n, "– còn trống (mm):", over.map(([i, d]) => `${i}:${-d}`).join(" "));
    if (o.length) { bad++; console.log("  TRÀN:", o.map(([i, d]) => `mặt ${i} +${d}mm`).join(", ")); if (!process.argv.includes("--force")) continue; }
    const pdf = await send("Page.printToPDF", { printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false });
    fs.writeFileSync(path.join(OUT, n + ".pdf"), Buffer.from(pdf.data, "base64"));
  }
} finally {
  ws.close(); chrome.kill(); await sleep(500);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* để hệ điều hành dọn */ }
}
if (bad) { console.error(`${bad} tệp có mặt bị tràn – chưa xuất PDF cho tệp đó`); process.exit(1); }
