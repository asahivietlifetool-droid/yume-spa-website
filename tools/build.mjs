#!/usr/bin/env node
// Yume Spa – dựng trang tĩnh cho từng ngôn ngữ để Google và trợ lý AI đọc được cả ba bản.
//
//   node tools/build.mjs           dựng index.html (tiếng Nhật), vi/index.html, en/index.html, sitemap.xml
//   node tools/build.mjs --check   chỉ kiểm tra: mã thoát 1 nếu trang tĩnh đang lệch so với i18n.js / template
//
// Nguồn: src/template.html (khung trang) + assets/js/i18n.js (chữ, bảng giá, link).
// Sửa chữ hoặc giá xong PHẢI chạy lại lệnh này rồi mới commit, nếu không Google sẽ đọc bản cũ.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { menuPage } from "./menu-page.mjs";
import { newsPages } from "./news-page.mjs";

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

const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/js/i18n.js"), "utf8"), sandbox);
vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/js/menu-data.js"), "utf8"), sandbox);
const Y = sandbox.window.YUME;
const M = sandbox.window.YUME_MENU;
const template = fs.readFileSync(path.join(ROOT, "src/template.html"), "utf8");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escAttr = (s) => esc(s).replace(/"/g, "&quot;");
const yen = (n) => "¥" + n.toLocaleString("ja-JP");

function t(lang, key) {
  const d = Y.t[lang] || {};
  return d[key] != null ? d[key] : (Y.t.ja[key] != null ? Y.t.ja[key] : "");
}

// Bảng giá trang chủ: các nhóm chính lấy từ menu-data.js (đủ giá ở trang menu/). main.js không vẽ lại khi có data-static.
// light: chỉ các món có top: true (list theo vùng dài 20 món, trang chủ chỉ hiện món tiêu biểu)
const HOME_CATS = { hand: 8, fixed: 3, foot: 6, facial: 5, light: 8 };
function menuHtml(lang) {
  const u = M.ui[lang];
  const L = (o) => (o && (o[lang] != null ? o[lang] : o.ja)) || "";
  return M.cats.filter((c) => HOME_CATS[c.id]).map((c) => {
    const pool = c.items.some((it) => it.top) ? c.items.filter((it) => it.top) : c.items;
    const items = pool.slice(0, HOME_CATS[c.id]).map((it) => {
      const p = it.soon ? esc(u.soon) : it.free ? esc(u.free) : it.ask ? `<small>${esc(u.ask)}</small>`
        : (lang === "ja" ? yen(it.price) + (it.from ? "<small>" + esc(u.from) + "</small>" : "")
          : (it.from ? "<small>" + esc(u.from) + "</small>" : "") + yen(it.price));
      return `<li><span class="n">${esc(L(it.n))}${it.d ? `<small class="d2">${esc(L(it.d))}</small>` : ""}</span>` +
        `<span class="p">${p}</span><span class="t">${it.min ? esc(it.min + u.min) : ""}</span></li>`;
    }).join("");
    const img = c.photos && c.photos.length ? c.photos[0][0] : "";
    return `<div class="menu-card cat-${c.id}">` +
      (img ? `<img class="menu-thumb" src="assets/img/menu/${img}-360.webp" width="360" height="450" loading="lazy" decoding="async" alt="${escAttr(L(c.photos[0][1]))}">` : "") +
      `<h3><i aria-hidden="true"></i>${esc(L(c.t))}</h3>` +
      ((c.homeNote || c.note) ? `<p class="d">${esc(L(c.homeNote || c.note))}</p>` : "") + `<ul class="price-list">${items}</ul></div>`;
  }).join("");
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

  // 3. Ngôn ngữ của trang, tiêu đề, mô tả
  html = html.replace('<html lang="ja">', `<html lang="${lang}" data-page-lang="${lang}" data-base="${up}">`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(t(lang, "meta.title"))}</title>`);
  html = html.replace(/(<meta name="description" content=")[^"]*(">)/, `$1${escAttr(t(lang, "meta.desc"))}$2`);
  html = html.replace(/(<meta property="og:title" content=")[^"]*(">)/, `$1${escAttr(t(lang, "meta.title"))}$2`);
  html = html.replace(/(<meta property="og:description" content=")[^"]*(">)/, `$1${escAttr(t(lang, "meta.og"))}$2`);
  html = html.replace(/(<meta property="og:image" content=")[^"]*(">)/, `$1${BASE}assets/img/logo.png$2`);

  html = html.replace('"url": "__BASE__"', `"url": "${BASE}${here.dir}"`);
  html = html.replace('"image": "__BASE__assets/img/logo.png"', `"image": "${BASE}assets/img/logo.png"`);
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
  html = html.replace('"hasOfferCatalog": "__OFFERS__"', `"hasOfferCatalog": ${JSON.stringify(catalog)}`);

  // 4. Địa chỉ chuẩn và liên kết giữa ba bản ngôn ngữ
  const alternates = LANGS.map((l) => `  <link rel="alternate" hreflang="${l.hreflang}" href="${BASE}${l.dir}">`).join("\n");
  const headExtra = `  <script>if(location.protocol==="http:"&&/(^|\\.)yumebeautyspa\\.com$/.test(location.hostname))location.replace("https:"+location.href.slice(5));</script>\n  <link rel="canonical" href="${BASE}${here.dir}">\n${alternates}\n` +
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
    html = html.replace(/((?:href|src)=")assets\//g, `$1${up}assets/`);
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
for (const l of LANGS) outputs.set(l.dir + "menu/index.html", menuPage(l.code, { Y, M, t, esc, escAttr, yen, BASE, LANGS }));
// Tin làm đẹp (src/news.json): news/, news/<slug>/ cho từng ngôn ngữ
const news = newsPages(ROOT, { Y, M, esc, escAttr, yen, BASE, LANGS });
for (const [file, html] of news.pages) outputs.set(file, html);
outputs.set("sitemap.xml", sitemap(["news/", ...news.slugs.map((s) => `news/${s}/`)]));
// Tài liệu nội bộ (bàn giao, báo cáo SNS, công cụ, app nhân viên) vẫn mở được qua đường dẫn vì repo công khai,
// nhưng không để Google đưa lên kết quả tìm kiếm tên quán.
const PRIVATE_PATHS = ["/docs/", "/print/", "/tools/", "/src/", "/staff/", "/cham-cong", "/*.md$"];
outputs.set("robots.txt", `User-agent: *\nAllow: /\n${PRIVATE_PATHS.map((p) => `Disallow: ${p}\n`).join("")}\nSitemap: ${BASE}sitemap.xml\n`);
// Trang 404 có thể hiện ở bất kỳ độ sâu thư mục nào, nên mọi đường dẫn trong đó là địa chỉ đầy đủ theo BASE.
outputs.set("404.html", fs.readFileSync(path.join(ROOT, "src/404.html"), "utf8").replaceAll("__BASE__", BASE));

let stale = 0;
for (const [file, content] of outputs) {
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
