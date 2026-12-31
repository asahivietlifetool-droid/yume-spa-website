#!/usr/bin/env node
// Yume Spa – dựng trang tĩnh cho từng ngôn ngữ để Google và trợ lý AI đọc được cả ba bản.
//
//   node tools/build.mjs           dựng index.html (tiếng Nhật), vi/index.html, en/index.html, sitemap.xml
//   node tools/build.mjs --check   chỉ kiểm tra: mã thoát 1 nếu trang tĩnh đang lệch so với i18n.js / template
//
// Nguồn: src/template.html (khung trang) + assets/js/i18n.js (chữ, bảng giá, link).
// Sửa chữ hoặc giá xong PHẢI chạy lại lệnh này rồi mới commit, nếu không Google sẽ đọc bản cũ.
// Sửa tệp trong assets/css hoặc assets/js cũng PHẢI dựng lại: trang gắn ?v=<mã băm nội dung> để trình duyệt khách tải bản mới (--check báo LỆCH nếu quên).
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { menuPage, stepHtml, upText } from "./menu-page.mjs";
import { newsPages } from "./news-page.mjs";
import { guidePages } from "./guide-page.mjs";
import { jstToday, modelOn, modelHeadScript, modelTopbar, modelHero, modelTile, modelSection, modelOffers } from "./model-campaign.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// Địa chỉ gốc của website. Đổi tên miền thì sửa đúng một dòng này rồi dựng lại.
// 27/11/2026 (L-023): tên miền chính thức là https://yumebeautyspa.com/ (đang chạy).
// yumespaadachi.com chỉ là tên miền dự phòng ở Tenten, còn khóa: không đổi BASE sang đó khi giám đốc chưa yêu cầu.
const BASE = "https://yumebeautyspa.com/";  // 27/11/2026: tên miền chính thức (lệnh L-023), GitHub Pages qua tệp CNAME
const LANGS = [
  { code: "ja", dir: "", hreflang: "ja" },
  { code: "en", dir: "en/", hreflang: "en" },
  { code: "vi", dir: "vi/", hreflang: "vi" },
];
const CHECK = process.argv.includes("--check");
// Ngày dựng theo giờ Nhật (thử: --today=YYYY-MM-DD). Quá hạn mục ネイルモデル (menu-data.js, cat "model".period) thì không đưa mục đó ra HTML.
const TODAY = jstToday();

const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/js/i18n.js"), "utf8"), sandbox);
vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/js/menu-data.js"), "utf8"), sandbox);
const Y = sandbox.window.YUME;
const M = sandbox.window.YUME_MENU;
const MODEL_ON = modelOn(M, TODAY);
// Giá lần đầu (menu-data.js opening): qua 25/1/2027 dựng lại là tự hết ở màn đầu và đầu phần làm mặt.
const OPENING_ON = TODAY <= "2027-01-25";
// Đợt nghỉ riêng (giám đốc 30/12/2026: nghỉ 31/12, 1/1, 2/1; mở lại 3/1). Hết ngày cuối: trang tự ẩn dải báo (script đầu trang), dựng lại thì bỏ khỏi HTML.
// Chữ ở i18n.js: hol.bar, hol.book, quick.hoursv, access.closedv.
const HOLIDAY = { from: "2026-12-31", to: "2027-01-02" };
const HOLIDAY_ON = TODAY <= HOLIDAY.to;
const holidayHead = HOLIDAY_ON ? `  <script>if(new Date(Date.now()+324e5).toISOString().slice(0,10)>"${HOLIDAY.to}")document.documentElement.classList.add("holiday-off");</script>\n` : "";
// Quà lễ thành nhân 3/1–10/1/2027 (giám đốc 31/12/2026): một dải trên cùng, script đầu trang chỉ hiện đúng các ngày này, sau 10/1 dựng lại thì bỏ khỏi HTML. Chữ ở i18n.js: sei.bar.
const SEIJIN = { from: "2027-01-03", to: "2027-01-10" };
const SEIJIN_ON = TODAY <= SEIJIN.to;
const seijinHead = SEIJIN_ON ? `  <script>(function(d){if(d>="${SEIJIN.from}"&&d<="${SEIJIN.to}")document.documentElement.classList.add("seijin-on")})(new Date(Date.now()+324e5).toISOString().slice(0,10));</script>\n` : "";
const opening = (ja) => { const it = M.opening.items.find((x) => x.n.ja === ja); if (!it) throw new Error("opening: không có món " + ja); return it; };
// Mốc tiền / thời gian ở đầu bảng giá (menu-data.js mocs): tăng dần; mỗi nút lọc khoảng (mốc trước, mốc này]
// trong các món có cả giá và giờ (giống bộ lọc trong menu-sheet.js) – khoảng nào cũng phải có món
{
  const whole = [...M.groups.flatMap((g) => g.cats.flatMap((id) => M.cats.find((c) => c.id === id).items)), ...M.sets.items]
    .filter((it) => !it.hidden && it.price != null)
    .map((it) => ({ yen: it.price, min: it.min || +((it.d && /約(\d+)分/.exec(it.d.ja || "")) || [])[1] || 0 }))
    .filter((x) => x.min);
  for (const k of ["yen", "min"]) M.mocs[k].items.reduce((a, b) => {
    if (!(b > a) || !whole.some((x) => x[k] > a && x[k] <= b)) throw new Error(`mocs ${k} ${b}: không có món nào trong khoảng ${a}–${b}`);
    return b;
  }, -1);
}
// Câu có {up} phải có gói để so
for (const c of M.cats) c.items.forEach((it, i) => { if (it.diff && /\{up\}/.test(it.diff.ja)) upText(M, "ja", `${c.no}-${i + 1}`, it.up); });
const template = fs.readFileSync(path.join(ROOT, "src/template.html"), "utf8");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escAttr = (s) => esc(s).replace(/"/g, "&quot;");
const yen = (n) => "¥" + n.toLocaleString("ja-JP");

function t(lang, key) {
  const d = Y.t[lang] || {};
  return d[key] != null ? d[key] : (Y.t.ja[key] != null ? Y.t.ja[key] : "");
}

// Bảng giá trang chủ (2/12/2026 khuya, giám đốc: "menu vào chủ yếu chỉ hiển thị móng"): 3 khung ngang nhau
// A ネイル / B フェイシャル / C ムダ毛ケア – giá "¥…〜", 5 món tiêu biểu (groups[].home), dòng gói, nút mở bảng trượt đúng nhóm.
// main.js không vẽ lại khi có data-static.
function menuHtml(lang) {
  const u = M.ui[lang];
  const L = (o) => (o && (o[lang] != null ? o[lang] : o.ja)) || "";
  const byId = Object.fromEntries(M.cats.map((c) => [c.id, c]));
  const fmt = (n, from) => lang === "ja" ? yen(n) + (from ? "<small>" + esc(u.from) + "</small>" : "") : (from ? "<small>" + esc(u.from) + "</small>" : "") + yen(n);
  return M.groups.map((g) => {
    const min = Math.min(...(g.from || g.cats).flatMap((id) => byId[id] ? byId[id].items : []).filter((it) => it.price && !it.soon).map((it) => it.price));
    const items = (g.home || []).map((ref) => {
      const [cid, n] = ref.split(":"); const c = byId[cid]; const it = c && c.items[n - 1];
      if (!it) return "";
      const p = it.soon ? esc(u.soon) : it.free ? esc(u.free) : it.ask ? `<small>${esc(u.ask)}</small>` : fmt(it.price, it.from);
      // gói dài nhất của món (12回 / 5回) ghi nhỏ dưới tên để khách thấy lợi ích
      const cc = c.courses || []; const best = cc.length ? cc[cc.length - 1] : null;
      // 21/12/2026: chia không chẵn thì ghi 約 / khoảng / about; 〜 và （） chỉ dùng cho tiếng Nhật
      let course = "";
      if (best && it[best[0]]) {
        const tot = it[best[0]], x = tot / best[2];
        const per = (Number.isInteger(x) ? "" : { ja: "約", vi: "khoảng ", en: "about " }[lang]) + yen(Math.round(x));
        const total = lang === "ja" ? yen(tot) + (it.from ? "〜" : "") : (it.from ? esc(u.from) : "") + yen(tot);
        const perTxt = lang === "ja" ? `（${esc(u.per)} ${per}）` : lang === "vi" ? ` (${esc(u.per)} ${per})` : ` (${per} ${esc(u.per)})`;
        course = `<small class="d2"><span class="nb">${esc(u[best[0]])} ${total}</span><span class="nb">${perTxt}</span></small>`;
      }
      return `<li><span class="n"><b class="code">${c.no}-${n}</b>${c.short ? esc(L(c.short)) + " " : ""}${esc(L(it.n)).replace("うるおい", '<span class="nb">うるおい</span>')}${course}</span>` +
        `<span class="p">${p}</span><span class="t">${it.min ? esc(it.min + u.min) : ""}</span></li>`;
    }).join("");
    return `<div class="svc-group grp-${g.key.toLowerCase()}">` +
      `<div class="svc-head"><span class="svc-key" aria-hidden="true">${g.key}</span><div class="svc-title"><h3>${esc(L(g.t))}</h3></div>` +
      `<p class="svc-from">${fmt(min, true)}</p></div>` +
      `<p class="d">${esc(L(g.d))}</p>${g.guide ? `<a class="svc-guide guide-btn" href="guide/${g.guide.slug}/">${esc(L(g.guide)).replace(/^(.*?[？?])\s*(.+)$/, "<b>$1</b> <span>$2</span>")}</a>` : ""}<ul class="price-list">${items}</ul>` +
      (g.promo ? `<p class="svc-promo">${esc(L(g.promo))}</p>` : "") +
      `<a class="svc-more" href="menu/#${g.id}">${esc(L(g.t))}${lang === "ja" ? "：" : " · "}${esc(u.all)}</a></div>`;
  }).join("");
}

// Khối "メニュー・料金" ngay dưới ảnh lớn (giám đốc 18/12/2026: "mở web ra là thấy menu chính, dễ bấm"):
// ô ネイルモデル (khi còn hạn) + 3 ô ảnh thật A ネイル / B フェイシャル / C ムダ毛ケア (23/12/2026: giám đốc cho bỏ ô C2 キッズ, menu vẫn còn), giá "¥…〜" tính từ menu-data.js.
// Liên kết menu/#… được assets/js/menu-sheet.js mở thành bảng menu trượt ngay trên trang.
function mainMenu(lang) {
  const u = M.ui[lang];
  const byId = Object.fromEntries(M.cats.map((c) => [c.id, c]));
  const from = (ids) => Math.min(...ids.flatMap((id) => byId[id] ? byId[id].items : []).filter((it) => it.price && !it.soon).map((it) => it.price));
  const fmt = (n) => lang === "ja" ? `${yen(n)}<small>〜</small>` : `<small>${esc(u.from)}</small>${yen(n)}`;
  const g = (id) => M.groups.find((x) => x.id === id);
  const tile = (href, img, key, title, desc, price) =>
    `<li><a href="${href}"><img src="assets/img/menu/${img}-360.webp" srcset="assets/img/menu/${img}-360.webp 360w, assets/img/menu/${img}-720.webp 720w" sizes="(max-width: 760px) 46vw, 360px" width="360" height="450" loading="lazy" decoding="async" alt="">` +
    `<span class="mm-body"><em>${esc(key)}</em><b>${esc(title)}</b><small>${esc(desc)}</small><strong>${fmt(price)}</strong></span></a></li>`;
  const tiles = [
    tile("menu/#g-nail", "yume-n-pearl-stone", "A", t(lang, "sv.nail"), t(lang, "sv.nail.d"), from(g("g-nail").from)),
    tile("menu/#g-facial", "yume-s-scope", "B", t(lang, "sv.facial"), t(lang, "sv.facial.d"), from(g("g-facial").from)),
    tile("menu/#g-hair", "yume-s-beds", "C", t(lang, "sv.hair"), t(lang, "sv.hair.d"), from(["light"]))
  ].join("");
  const h = { M, esc, escAttr, yen, lang };
  return `<section class="mm" id="main-menu" aria-labelledby="mm-title">
    <div class="wrap">
      <div class="mm-head"><h2 class="h-bar" id="mm-title">${esc(t(lang, "mm.title"))}</h2><a class="mm-all" href="menu/">${esc(u.all)}</a></div>
      <ul class="mm-list">${MODEL_ON ? modelTile(h) : ""}${tiles}</ul>
      <p class="note small mm-note">${esc(u.extra)}</p>
    </div>
  </section>`;
}

// Concept gọn (19/12/2026): đoạn thơ đầu hiện sẵn, phần còn lại trong <details> 「続きを読む」. Không gắn data-i18n
// (main.js gán lại chữ theo data-i18n sẽ làm mất cách tách đoạn).
function conceptPoem(lang) {
  const body = String(t(lang, "concept.body") || ""); const i = body.indexOf("\n\n");
  const first = i < 0 ? body : body.slice(0, i), rest = i < 0 ? "" : body.slice(i + 2);
  return `<p class="concept-poem">${esc(first)}</p>` +
    (rest ? `\n        <details class="concept-more"><summary>${esc(t(lang, "concept.more"))}</summary><p class="concept-poem">${esc(rest)}</p></details>` : "");
}

// Giá lần đầu ở màn đầu (29/12/2026, giám đốc: "Sửa web đi"): móng, da mặt, móng + da mặt. Giá lấy từ opening; bấm món da mặt thì tới #facial.
function heroOpen(lang) {
  if (!OPENING_ON) return "";
  const one = (href, key, price) => `<a href="${href}">${esc(t(lang, "hero.o." + key))} <b>${price}</b></a>`;
  const nail = yen(opening("ワンカラー・ラメグラデーション").price);
  return `<p class="hero-open"><span data-i18n="hero.open">${esc(t(lang, "hero.open"))}</span>` +
    one("menu/#coupon", "nail", lang === "ja" ? nail + "〜" : esc(M.ui[lang].from) + nail) +
    one("#facial", "face", yen(opening("毛穴クレンジングフェイシャル60分").price)) +
    one("#facial", "set", yen(opening("ワンカラー＋フェイシャル40分").price)) + "</p>";
}

// Khối フェイシャル trang chủ (19/12/2026 ảnh + video; 21/12/2026 làm lại – giám đốc: "không có tý hấp dẫn… cứ chung chung"):
// trái = 4 ảnh / video thật có chú thích (soi da → xông hơi → làm tay → mặt nạ), phải = chọn theo điều khách lo (menu-data.js faceFinder: tag + câu khách nói, mở từng câu).
// Tên, phút, giá lấy từ món gốc. Video không tiếng, chỉ tải và chạy khi cuộn tới, có nút dừng (main.js). Giá "¥…〜" tính từ g-facial.
function facialMedia(lang) {
  const u = M.ui[lang]; const byId = Object.fromEntries(M.cats.map((c) => [c.id, c]));
  const L = (o) => (o && (o[lang] != null ? o[lang] : o.ja)) || "";
  const byCode = (code) => { const [no, k] = code.split("-"), x = M.cats.find((c) => c.no === no); if (!x || !x.items[k - 1]) throw new Error("Không có mã " + code); return x.items[k - 1]; };
  const g = M.groups.find((x) => x.id === "g-facial");
  const min = Math.min(...(g.from || g.cats).flatMap((id) => byId[id] ? byId[id].items : []).filter((it) => it.price && !it.soon).map((it) => it.price));
  const from = (n) => lang === "ja" ? `${yen(n)}<small>〜</small>` : `<small>${esc(u.from)}</small>${yen(n)}`;
  const cap = (k) => `<p class="fm-step"><b>${esc(t(lang, "fm." + k))}</b><span>${esc(t(lang, `fm.${k}b`))}</span></p>`;
  const img = (name, k) => `<li><img src="assets/img/menu/${name}-360.webp" srcset="assets/img/menu/${name}-360.webp 360w, assets/img/menu/${name}-720.webp 720w" sizes="(max-width: 760px) 46vw, 270px" width="360" height="450" loading="lazy" decoding="async" alt="${escAttr(t(lang, "fm." + k))}">${cap(k)}</li>`;
  const video = (name, k) => `<li class="fm-video"><div><video muted loop playsinline preload="none" poster="assets/video/${name}-poster-540.webp" width="540" height="720" aria-label="${escAttr(t(lang, "fm." + k))}"><source src="assets/video/${name}-540.mp4" type="video/mp4"></video>` +
    `<button type="button" class="fm-toggle" data-play="${escAttr(t(lang, "fm.play"))}" data-pause="${escAttr(t(lang, "fm.pause"))}" aria-label="${escAttr(t(lang, "fm.play"))}" hidden></button></div>${cap(k)}</li>`;
  const F = M.faceFinder;
  // 29/12/2026: 3 điều khách nữ làm mặt chọn nhiều nhất đứng trước (毛穴 41.7%, ハリ・ツヤ 37.4%, しわ 31.8% / 乾燥 31.2% – Recruit 美容センサス 2025, tr. 39), phần còn lại nằm trong fm-rest.
  const TOP = ["ニキビ肌・毛穴", "ハリ・ツヤ", "小じわ・乾燥"].map((ja) => { const x = F.items.find((y) => y.tag.ja === ja); if (!x) throw new Error("faceFinder: không có nhóm " + ja); return x; });
  const rest = F.items.filter((x) => !TOP.includes(x));
  const row = (x, i) => {
    const opts = x.opts.map((o) => ({ ...o, it: byCode(o.ref) }));
    const low = Math.min(...opts.map((o) => o.it.price));
    return `<details name="fm-q"${i ? "" : " open"}><summary><span class="fm-q"><b>${esc(L(x.tag))}</b><small>${esc(L(x.q))}</small></span><span class="fm-from">${opts.length > 1 ? from(low) : yen(low)}</span></summary>
          <div class="fm-a"><p>${esc(L(x.a))}</p>
          <ul>${opts.map((o) => `<li><a href="menu/#${o.ref}" data-ms-skip><b>${esc(L(o.it.n)).replace(/(フェイシャル)$/, '<span class="nb">$1</span>')}</b><span class="fm-min">${esc(o.it.min + u.min)}</span><span class="fm-yen">${yen(o.it.price)}</span><small>${stepHtml(M, lang, o, esc)}</small></a></li>`).join("")}</ul></div></details>`;
  };
  const finder = TOP.map(row).join("\n        ") +
    `\n        <details class="fm-rest"><summary><span class="fm-q"><b>${esc(t(lang, "fm.rest"))}</b><small>${esc(rest.map((x) => L(x.tag)).join(lang === "ja" ? "／" : " · "))}</small></span></summary>\n        ` +
    rest.map((x) => row(x, 1)).join("\n        ") + "</details>";
  const first = (ja) => { const it = opening(ja); return `<li><a href="#booking"><em>${esc(t(lang, "fm.first"))}</em><b>${esc(L(it.n)).replace(/(フェイシャル\d+分)$/, '<span class="nb">$1</span>')}</b><span class="fm-yen">${yen(it.price)}</span></a></li>`; };
  const offer = OPENING_ON ? `
        <ul class="fm-offer">${first("毛穴クレンジングフェイシャル60分")}${first("ワンカラー＋フェイシャル40分")}</ul>
        <p class="fm-offer-note">${esc(t(lang, "fm.firstn"))}</p>` : "";
  return `<section class="fm" id="facial" aria-labelledby="fm-title">
    <div class="wrap">
      <div class="fm-head">
        <h2 class="h-bar" id="fm-title">${esc(t(lang, "fm.title"))} <span class="fm-price">${from(min)}</span></h2>${offer}
        <p class="fm-lead">${esc(t(lang, "fm.lead"))}</p>
      </div>
      <div class="fm-two">
      <ol class="fm-media">
        ${img("yume-s-scope", "s1")}
        ${video("yume-facial", "s2")}
        ${video("yume-facial-hand", "s3")}
        ${img("yume-f-packs", "s4")}
      </ol>
      <div class="fm-find">
        <h3>${esc(L(F.t))}</h3>
        ${finder}
        <p class="fm-go"><a class="btn btn-dark" href="#booking">${esc(t(lang, "cta.web"))}</a><a class="fm-more" href="menu/#g-facial">${esc(t(lang, "fm.more"))}</a></p>
      </div>
      </div>
    </div>
  </section>`;
}

function faqJsonLd(lang) {
  const entities = [];
  for (let i = 1; t(lang, "faq.q" + i); i++) {
    entities.push({ "@type": "Question", name: t(lang, "faq.q" + i),
      acceptedAnswer: { "@type": "Answer", text: t(lang, "faq.a" + i) } });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", inLanguage: lang, mainEntity: entities }, null, 2);
}

function page(lang) {
  const here = LANGS.find((l) => l.code === lang);
  const up = here.dir ? "../" : "";
  let html = template;

  // 1. Chữ của mọi phần tử có data-i18n
  html = html.replace(/(<([a-z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g,
    (whole, open, _tag, key, _inner, close) => {
      const value = t(lang, key);
      return value ? open + esc(value) + close : whole;
    });

  // 1b. Chữ thay thế (alt) của ảnh có data-i18n-alt
  html = html.replace(/<img\b[^>]*\bdata-i18n-alt="([^"]+)"[^>]*>/g, (tag, key) => {
    const value = t(lang, key);
    return value ? tag.replace(/\balt="[^"]*"/, `alt="${escAttr(value)}"`) : tag;
  });

  // 2. Bảng giá nằm sẵn trong HTML
  html = html.replace('<div class="menu-grid" id="menu-grid"></div>',
    `<div class="menu-grid" id="menu-grid" data-static="1">${menuHtml(lang)}</div>`);

  // 2a. Mục ネイルモデル (còn hạn): dải trên cùng, nhãn trên ảnh lớn, menu đầu trang, mục riêng; hết hạn thì bỏ hẳn
  //     và phần thay thế (.js-model-alt: dải khai trương, nhãn ¥4,500, nút WEB予約 ở thanh dưới) hiện bình thường.
  const LINE0 = Y.links && Y.links.line && !/XXXX/.test(Y.links.line) ? Y.links.line : "";
  const hm = { M, esc, escAttr, yen, lang, line: LINE0 };
  html = html.replace("<!--HOLIDAY_BAR-->\n", HOLIDAY_ON ? `<p class="topbar topbar-holiday js-holiday">${t(lang, "hol.bar").split("|").map((x) => `<span>${esc(x.trim())}</span>`).join(" ")}</p>\n` : "")
    .replace("<!--SEIJIN_BAR-->\n", SEIJIN_ON ? `<a class="topbar topbar-seijin" href="#booking">${t(lang, "sei.bar").split("|").map((x) => `<span>${esc(x.trim())}</span>`).join(" ")}</a>\n` : "")
    .replace("      <!--HOLIDAY_BOOKING-->\n", HOLIDAY_ON ? `      <p class="bk-holiday js-holiday" data-i18n="hol.book">${esc(t(lang, "hol.book"))}</p>\n` : "")
    .replace('    "specialOpeningHoursSpecification": "__HOLIDAY__",\n', HOLIDAY_ON ? `    "specialOpeningHoursSpecification": [{ "@type": "OpeningHoursSpecification", "opens": "00:00", "closes": "00:00", "validFrom": "${HOLIDAY.from}", "validThrough": "${HOLIDAY.to}" }],\n` : "");
  html = html.replace("<!--MAIN_MENU-->", mainMenu(lang))
    .replace("<!--CONCEPT_POEM-->", conceptPoem(lang))
    .replace("<!--FACIAL_MEDIA-->", facialMedia(lang))
    .replace("<!--HERO_OPEN-->", heroOpen(lang));
  if (MODEL_ON) {
    html = html.replace("<!--MODEL_TOPBAR-->", modelTopbar(hm))
      .replace("<!--MODEL_HERO-->", modelHero(hm))
      .replace("<!--MODEL_SECTION-->", modelSection(hm, "home"));
  } else {
    html = html.replace(/<!--MODEL_[A-Z]+-->\n?/g, "")
      .replace(/<a\b[^>]*\bjs-model(?![\w-])[^>]*>[^<]*<\/a>\n?/g, "")
      .replace(/ js-model-alt\b/g, "");
  }

  // 2b. Giá "¥…〜" của 3 thẻ nhóm ở mục Service (tính từ menu-data.js, groups[].from)
  html = html.replace(/__SVFROM_([a-z-]+)__/g, (_w, gid) => {
    const g = M.groups.find((x) => x.id === gid); const byId = Object.fromEntries(M.cats.map((c) => [c.id, c]));
    const min = Math.min(...(g.from || g.cats).flatMap((id) => byId[id] ? byId[id].items : []).filter((it) => it.price && !it.soon).map((it) => it.price));
    return lang === "ja" ? `${yen(min)}<small>〜</small>` : `<small>${esc(M.ui[lang].from)}</small>${yen(min)}`;
  });

  // 3. Ngôn ngữ của trang, tiêu đề, mô tả
  // Shippori Mincho không có dấu tiếng Việt: trang Việt tải Noto Serif cho tiêu đề
  if (lang === "vi") html = html.replaceAll("Shippori+Mincho:wght@700", "Noto+Serif:wght@600;700");
  html = html.replace('<html lang="ja">', `<html lang="${lang}" data-page-lang="${lang}" data-base="${up}">`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(t(lang, "meta.title"))}</title>`);
  html = html.replace(/(<meta name="description" content=")[^"]*(">)/, `$1${escAttr(t(lang, "meta.desc"))}$2`);
  html = html.replace(/(<meta property="og:title" content=")[^"]*(">)/, `$1${escAttr(t(lang, "meta.title"))}$2`);
  html = html.replace(/(<meta property="og:description" content=")[^"]*(">)/, `$1${escAttr(t(lang, "meta.og"))}$2`);
  html = html.replace(/(<meta property="og:image" content=")[^"]*(">)/, `$1${BASE}assets/img/og-yume.jpg$2`);

  html = html.replace('"url": "__BASE__"', `"url": "${BASE}${here.dir}"`);
  html = html.replace('"image": "__BASE__assets/img/logo.png"', `"image": ["${BASE}assets/img/og-yume.jpg", "${BASE}assets/img/gallery/space-front.webp"]`);
  // Mô tả trong dữ liệu có cấu trúc theo ngôn ngữ của trang (lấy phần sau "｜" của tiêu đề)
  const tagline = String(t(lang, "meta.title")).split(/｜| \| /).slice(1).join(" ").trim();
  if (tagline) html = html.replace('"description": "竹ノ塚駅徒歩1分のネイル＆フェイシャルケアサロン"', `"description": ${JSON.stringify(tagline)}`);

  // 3b. LINE là kênh liên hệ chính (30/11/2026): có link thật thì nút LINE hiện sẵn trong HTML (không cần JS),
  //     nút điện thoại ở đầu trang / dải đặt lịch / thanh dưới bị ẩn (số điện thoại vẫn còn ở mục ご予約).
  const LINE = Y.links && Y.links.line;
  if (LINE && !/XXXX/.test(LINE)) {
    html = html.replace(/<(a|div|img)\b([^>]*\bclass="[^"]*\bjs-line(?:-box)?\b[^"]*"[^>]*)>/g, (_tag, name, attrs) => {
      let a = attrs.replace(/\s+hidden\b/, "");
      if (name === "a") a = a.replace(/href="#"/, `href="${escAttr(LINE)}"`);
      return `<${name}${a}>`;
    });
    html = html.replace(/<a\b([^>]*\bclass="[^"]*\bjs-tel\b[^"]*"[^>]*)>/g, (tag, attrs) => /\shidden\b/.test(attrs) ? tag : `<a${attrs} hidden>`);
  }

  // 3c. Bảng dịch vụ + giá trong dữ liệu có cấu trúc (Google hiểu quán làm gì, giá bao nhiêu) – lấy từ menu-data.js
  const L2 = (o) => (o && (o[lang] != null ? o[lang] : o.ja)) || "";
  const catalog = {
    "@type": "OfferCatalog",
    name: lang === "ja" ? "メニュー・料金" : lang === "vi" ? "Bảng giá" : "Menu & prices",
    itemListElement: M.cats.filter((c) => ["hand", "fixed", "tips", "foot", "facial", "light", "kids", "wax"].includes(c.id)).map((c) => ({
      "@type": "OfferCatalog",
      name: L2(c.t),
      itemListElement: c.items.filter((it) => it.price && !it.soon).map((it) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: L2(it.n) },
        priceSpecification: { "@type": "PriceSpecification", price: it.price, priceCurrency: "JPY", valueAddedTaxIncluded: true, ...(it.from ? { minPrice: it.price } : {}) }
      }))
    }))
  };
  if (MODEL_ON) catalog.itemListElement.unshift(modelOffers({ M, lang }));
  html = html.replace('"hasOfferCatalog": "__OFFERS__"', `"hasOfferCatalog": ${JSON.stringify(catalog)}`);

  // 4. Địa chỉ chuẩn và liên kết giữa ba bản ngôn ngữ
  const alternates = LANGS.map((l) => `  <link rel="alternate" hreflang="${l.hreflang}" href="${BASE}${l.dir}">`).join("\n");
  const headExtra = holidayHead + seijinHead + (MODEL_ON ? modelHeadScript(M) : "") + `  <script>if(location.protocol==="http:"&&/(^|\\.)yumebeautyspa\\.com$/.test(location.hostname))location.replace("https:"+location.href.slice(5));</script>\n  <link rel="canonical" href="${BASE}${here.dir}">\n${alternates}\n` +
    `  <link rel="alternate" hreflang="x-default" href="${BASE}">\n` +
    `  <meta property="og:url" content="${BASE}${here.dir}">\n` +
    `  <script type="application/ld+json">\n${faqJsonLd(lang)}\n  </script>\n`;
  html = html.replace("</head>", headExtra + "</head>");

  // 5. Nút đổi ngôn ngữ dẫn sang trang của ngôn ngữ đó
  html = html.replace(/<button type="button" data-lang="(ja|vi|en)" aria-pressed="(?:true|false)">/g,
    (_whole, code) => {
      const target = LANGS.find((l) => l.code === code);
      return `<button type="button" data-lang="${code}" data-href="${up}${target.dir}" aria-pressed="${code === lang}">`;
    });

  // 6. Đường dẫn tới assets từ thư mục con
  if (up) {
    html = html.replace(/((?:href|src|poster)=")assets\//g, `$1${up}assets/`);
    html = html.replace(/(srcset=")([^"]+)(")/g, (_whole, open, list, close) =>
      open + list.split(",").map((part) => part.trim().replace(/^assets\//, up + "assets/")).join(", ") + close);
  }

  const note = "<!-- Tệp này do tools/build.mjs tạo ra. Đừng sửa tay: sửa src/template.html hoặc assets/js/i18n.js rồi chạy node tools/build.mjs -->";
  return html.replace(/^(<!doctype html>\n)/i, "$1" + note + "\n");
}

function sitemap(extra) {
  const group = (sub) => LANGS.map((l) => {
    const links = LANGS.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${BASE}${a.dir}${sub}"/>`).join("\n");
    return `  <url>\n    <loc>${BASE}${l.dir}${sub}</loc>\n${links}\n  </url>`;
  }).join("\n");
  const subs = ["", "menu/", ...extra];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${subs.map(group).join("\n")}\n</urlset>\n`;
}

const outputs = new Map(LANGS.map((l) => [l.dir + "index.html", page(l.code)]));
for (const l of LANGS) outputs.set(l.dir + "menu/index.html", menuPage(l.code, { Y, M, t, esc, escAttr, yen, BASE, LANGS, MODEL_ON }));
// Bản in song ngữ (giám đốc 21/12/2026): chữ Nhật lớn + tiếng Việt / tiếng Anh nhỏ – noindex, không vào sitemap
for (const sub of ["vi", "en"]) outputs.set(`menu/ja-${sub}/index.html`, menuPage("ja", { Y, M, t, esc, escAttr, yen, BASE, LANGS, MODEL_ON, sub }));
// Tin làm đẹp (src/news.json): news/, news/<slug>/ cho từng ngôn ngữ
const news = newsPages(ROOT, { Y, M, esc, escAttr, yen, BASE, LANGS });
for (const [file, html] of news.pages) outputs.set(file, html);
// Trang giải thích cho khách mới: guide/face/, guide/hair/ (src/guide/)
const guides = guidePages(ROOT, { Y, M, esc, escAttr, BASE, LANGS });
for (const [file, html] of guides.pages) outputs.set(file, html);
outputs.set("sitemap.xml", sitemap([...guides.slugs.map((s) => `guide/${s}/`), "news/", ...news.slugs.map((s) => `news/${s}/`)]));
// Tài liệu nội bộ (bàn giao, báo cáo SNS, công cụ, app nhân viên) vẫn mở được qua đường dẫn vì repo công khai,
// nhưng không để Google đưa lên kết quả tìm kiếm tên quán.
const PRIVATE_PATHS = ["/docs/", "/print/", "/tools/", "/src/", "/staff/", "/cham-cong", "/*.md$"];
outputs.set("robots.txt", `User-agent: *\nAllow: /\n${PRIVATE_PATHS.map((p) => `Disallow: ${p}\n`).join("")}\nSitemap: ${BASE}sitemap.xml\n`);
// Trang 404 có thể hiện ở bất kỳ độ sâu thư mục nào, nên mọi đường dẫn trong đó là địa chỉ đầy đủ theo BASE.
outputs.set("404.html", fs.readFileSync(path.join(ROOT, "src/404.html"), "utf8").replaceAll("__BASE__", BASE));

// 19/12/2026: gắn ?v=<mã băm nội dung> vào CSS / JS của trang dựng. GitHub Pages cho trình duyệt giữ tệp 10 phút và trình duyệt
// hay giữ lâu hơn, nên sửa CSS (vd. đổi ảnh nền) mà khách vẫn thấy bản cũ. Tệp đổi → mã đổi → trình duyệt tải bản mới ngay khi trang tải lại.
const HASHES = new Map();
const verOf = (rel) => { if (!HASHES.has(rel)) { const f = path.join(ROOT, rel); HASHES.set(rel, fs.existsSync(f) ? createHash("sha1").update(fs.readFileSync(f)).digest("hex").slice(0, 8) : ""); } return HASHES.get(rel); };
const bust = (html) => html.replace(/((?:href|src)=")((?:https:\/\/yumebeautyspa\.com\/|(?:\.\.\/)*)(assets\/(?:css|js)\/[^"?#]+\.(?:css|js)))"/g,
  (m, a, url, rel) => { const v = verOf(rel); return v ? `${a}${url}?v=${v}"` : m; });
let stale = 0;
for (const [file, raw] of outputs) {
  const content = file.endsWith(".html") ? bust(raw) : raw;
  const target = path.join(ROOT, file);
  if (CHECK) {
    const current = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : null;
    if (current !== content) { stale++; console.log("LỆCH: " + file); }
  } else {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
    console.log("Đã dựng " + file);
  }
}
if (CHECK) {
  console.log(stale ? `${stale} tệp cần dựng lại: chạy node tools/build.mjs` : "Trang tĩnh khớp với i18n.js và template.");
  process.exit(stale ? 1 : 0);
}
