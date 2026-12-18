// Yume Spa – trang menu đầy đủ, mỗi ngôn ngữ một trang riêng (menu/, vi/menu/, en/menu/).
// Nguồn: assets/js/menu-data.js (bản nhân viên "新料金メニュー案", giám đốc duyệt 26/11/2026).
// Cách trình bày tham khảo trang tiệm trên Hot Pepper Beauty: クーポン (ưu đãi lần đầu) ở trên,
// rồi từng nhóm menu có ảnh mẫu, tên, thời gian, giá; ghi chú điều kiện ngay dưới nhóm.
// In: nhiều trang A4 (CSS @media print trong assets/css/menu.css).

import { modelSection, modelHeadScript } from "./model-campaign.mjs";

const PHONE = "070-2813-6693";
const EMAIL = "booking.yumespa.takenotsuka@gmail.com";

export function menuPage(lang, { Y, M, t, esc, escAttr, yen, BASE, LANGS, MODEL_ON }) {
  const here = LANGS.find((l) => l.code === lang);
  const up = "../" + (here.dir ? "../" : "");
  const self = `${BASE}${here.dir}menu/`;
  const u = M.ui[lang];
  const L = (o) => (o && (o[lang] != null ? o[lang] : o.ja)) || "";
  const price = (it) => it.soon ? `<span class="m-soon">${esc(u.soon)}</span>`
    : it.free ? `<span class="m-free">${esc(u.free)}</span>`
    : it.ask ? `<span class="m-soon">${esc(u.ask)}</span>`
    : `${yen(it.price)}${it.from ? `<small>${esc(u.from.trim())}</small>` : ""}`;
  const fmtPrice = (it) => lang === "ja" ? price(it)
    : it.soon || it.free || it.ask ? price(it) : `${it.from ? `<small>${esc(u.from)}</small>` : ""}${yen(it.price)}`;

  const coupon = `<section class="m-coupon" id="coupon" aria-labelledby="coupon-h">
      <header class="m-sec-head"><p class="m-en">${esc(M.opening.en)}</p><h2 id="coupon-h">${esc(L(M.opening.t))}</h2></header>
      <ul class="m-coupons">${M.opening.items.map((it) =>
        `<li><span class="m-tag">${esc(u.coupon)}</span><span class="m-cn">${esc(L(it.n))}</span><span class="m-cp">${yen(it.price)}</span></li>`).join("")}</ul>
      <p class="m-cond">${esc(L(M.opening.cond))}</p>
    </section>`;

  // 3 nhóm lớn (giám đốc 2/12): ネイル / フェイシャル / ムダ毛ケア – nút lớn ở đầu trang, mỗi nhóm có mục lục nhỏ riêng.
  const byId = Object.fromEntries(M.cats.map((c) => [c.id, c]));
  const toc = `<nav class="m-groups" id="groups" aria-label="${escAttr(u.pick)}">${M.groups.map((g) =>
    `<a href="#${g.id}"><b>${g.key}</b><span class="m-gt">${esc(L(g.t))}</span><small>${esc(L(g.d))}</small></a>`).join("")}` +
    `<a class="m-gset" href="#sets"><b>${M.sets.no}</b><span class="m-gt">${esc(L(M.sets.t))}</span></a></nav>`;

  // Nhãn trên ảnh (18/12/2026): "nail" = 当店施術例, "salon" = 店内, "illust" = hình vẽ (chú thích đã ghi), không ghi = ảnh minh họa → イメージ
  const ptag = (kind) => kind === "illust" ? "" : `<span class="m-ptag${kind ? "" : " is-stock"}">${esc(kind === "nail" ? u.real : kind === "salon" ? u.salon : u.stock)}</span>`;
  const catHtml = (c) => {
    const photos = (c.photos || []).map(([img, cap, kind]) =>
      `<figure><img src="${up}assets/img/menu/${img}-360.webp" srcset="${up}assets/img/menu/${img}-360.webp 360w, ${up}assets/img/menu/${img}-720.webp 720w" sizes="(max-width: 640px) 42vw, 170px" width="360" height="450" loading="lazy" decoding="async" alt="${escAttr(L(cap))}">${ptag(kind)}<figcaption>${esc(L(cap))}</figcaption></figure>`).join("");
    // cột gói: c.courses = [[trường, trả bằng mấy lần, số lần]] (6回=5回分, 12回=9回分, フェイシャル5回=4回分)
    const cc = c.courses || (c.course ? [["six", 5, 6]] : []);
    const cols = 2 + (c.time ? 1 : 0) + cc.length;
    const per = (v, n) => { const x = v / n; return (Number.isInteger(x) ? "" : "≈") + yen(Math.round(x)); };
    // sub: tiêu đề nhóm nhỏ (人気セット, 顔…) hiện trước món
    // mã dịch vụ <mục>-<thứ tự> (A1-1, C1-6…) để khách, nhân viên, LINE gọi đúng món
    const rows = c.items.map((it, i) =>
      (it.sub ? `<tr class="m-sub${it.simg ? " has-img" : ""}"><th scope="colgroup" colspan="${cols}">${it.simg ? `<img class="m-subimg" src="${up}assets/img/menu/${it.simg}-360.webp" srcset="${up}assets/img/menu/${it.simg}-360.webp 360w, ${up}assets/img/menu/${it.simg}-720.webp 720w" sizes="110px" width="360" height="450" loading="lazy" decoding="async" alt="">` : ""}<span>${esc(L(it.sub))}</span></th></tr>` : "") +
      `<tr${it.star ? ' class="is-star"' : ""}><th scope="row"><span class="m-no">${c.no}-${i + 1}</span>${esc(L(it.n))}${it.star ? ` <span class="m-star">${esc(u.star)}</span>` : ""}${it.d ? `<small>${esc(L(it.d))}</small>` : ""}${c.time && it.min && cc.length ? `<small class="m-tm">${esc(it.min + u.min)}</small>` : ""}</th>` +
      (c.time ? `<td class="m-min">${it.min ? esc(it.min + u.min) : "—"}</td>` : "") +
      `<td class="m-price">${fmtPrice(it)}</td>` +
      cc.map(([k, , n]) => `<td class="m-six">${it[k] ? `${yen(it[k])}${it.from ? "〜" : ""}<small>${esc(u.per)} ${per(it[k], n)}</small>` : "—"}</td>`).join("") + `</tr>`).join("");
    const side = c.photos && c.photos.length > 0 && c.photos.length <= 2;
    return `<section class="m-cat${c.compact ? " is-compact" : ""}${side ? " is-side" : ""}${cc.length ? " has-six" : ""}${cc.length > 1 ? " has-six2" : ""}" id="${c.id}" aria-labelledby="${c.id}-h">
      <header class="m-sec-head"><p class="m-en"><b>${c.no}</b> ${esc(c.en)}</p><h3 id="${c.id}-h">${esc(L(c.t))}</h3></header>
      ${photos ? `<div class="m-photos">${photos}</div>` : ""}
      <div class="m-body"><table class="m-table"><thead><tr><th scope="col"></th>${c.time ? `<th scope="col" class="m-min-h">${esc(u.time)}</th>` : ""}<th scope="col">${esc(u.price)}</th>${cc.map(([k]) => `<th scope="col">${esc(u[k])}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table>
      ${c.note ? `<p class="m-note">${esc(L(c.note))}</p>` : ""}</div>
    </section>`;
  };
  const cats = M.groups.map((g) => {
    const list = g.cats.map((id) => byId[id]).filter(Boolean);
    const sub = list.length > 1 ? `<nav class="m-toc" aria-label="${escAttr(L(g.t))}">${list.map((c) =>
      `<a href="#${c.id}"><b>${c.no}</b>${esc(L(c.t))}</a>`).join("")}</nav>` : "";
    return `<section class="m-group" id="${g.id}" aria-labelledby="${g.id}-h">
      <header class="m-group-head"><span class="m-gkey" aria-hidden="true">${g.key}</span><div><p class="m-gen">${esc(g.en)}</p><h2 id="${g.id}-h">${esc(L(g.t))}</h2></div></header>
      ${g.promo ? `<p class="m-promo">${esc(L(g.promo))}</p>` : ""}
      ${sub}
${list.map(catHtml).join("\n")}
    </section>`;
  }).join("\n");

  const sets = `<section class="m-cat m-sets" id="sets" aria-labelledby="sets-h">
      <header class="m-sec-head"><p class="m-en"><b>${M.sets.no}</b> ${esc(M.sets.en)}</p><h2 id="sets-h">${esc(L(M.sets.t))}</h2></header>
      <p class="m-lead2">${esc(L(M.sets.note))}</p>
      <ul class="m-setlist">${M.sets.items.map((it, i) =>
        `<li><p class="m-sn"><span class="m-no">${M.sets.no}-${i + 1}</span>${esc(L(it.n))}</p><p class="m-sd">${esc(L(it.d))}</p><p class="m-sp">${it.ask ? `<span class="m-setp"><b>${esc(u.ask)}</b></span>` : `<span class="m-sum">${esc(u.sum)} ${yen(it.sum)}</span><span class="m-setp">${esc(u.setp)} <b>${yen(it.price)}</b></span>`}</p></li>`).join("")}</ul>
    </section>`;

  const LINE = Y.links && Y.links.line && !/XXXX/.test(Y.links.line) ? Y.links.line : "";
  // Thanh menu cố định dưới màn hình điện thoại – cùng 4 mục với trang chủ, giữ ngôn ngữ của trang (18/12/2026)
  const qb = (k) => t(lang, k);
  const quickbar = `<nav class="m-quickbar" aria-label="Quick links">
    <a class="qb-menu" href="#groups">${esc(qb("qb.menu"))}</a>
    ${MODEL_ON ? `<a class="qb-model js-model" href="#model">${esc(qb("qb.model"))}</a>\n    <a class="qb-book js-model-alt" href="${up}${here.dir}#booking">${esc(qb("cta.web"))}</a>` : `<a class="qb-book" href="${up}${here.dir}#booking">${esc(qb("cta.web"))}</a>`}
    <a href="${up}${here.dir}#access">${esc(qb("qb.access"))}</a>
    ${LINE ? `<a class="qb-line" href="${escAttr(LINE)}" target="_blank" rel="noopener">${esc(qb("qb.line"))}</a>` : ""}
  </nav>`;
  const alternates = LANGS.map((l) => `  <link rel="alternate" hreflang="${l.hreflang}" href="${BASE}${l.dir}menu/">`).join("\n");
  const langNav = LANGS.map((l) => `<a href="${up}${l.dir}menu/"${l.code === lang ? ' aria-current="page"' : ""}>${{ ja: "日本語", vi: "Tiếng Việt", en: "English" }[l.code]}</a>`).join("");
  const title = `${u.title}｜Yume Beauty Spa & Nail`;

  return `<!doctype html>
<!-- Tệp này do tools/build.mjs (tools/menu-page.mjs) tạo ra. Đừng sửa tay: sửa assets/js/menu-data.js rồi chạy node tools/build.mjs -->
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${escAttr(t(lang, "mp.loc") + " · " + t(lang, "mp.hours") + " · " + u.lead)}">
  <meta property="og:title" content="${escAttr(title)}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="${BASE}assets/img/menu/yume-n-french-720.webp">
  <meta property="og:url" content="${self}">
${MODEL_ON ? modelHeadScript(M) : ""}  <script>if(location.protocol==="http:"&&/(^|\\.)yumebeautyspa\\.com$/.test(location.hostname))location.replace("https:"+location.href.slice(5));</script>
  <link rel="canonical" href="${self}">
${alternates}
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" href="${up}assets/img/icon-32.png" sizes="32x32">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;500;600&family=Noto+Sans+JP:wght@400;500&family=Noto+Sans:wght@400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${up}assets/css/menu.css">
  <link rel="stylesheet" href="${up}assets/css/model.css">
</head>
<body class="lang-${lang}">
  <nav class="m-tools" aria-label="tools">
    <a href="${up}${here.dir}">${esc(t(lang, "mp.back"))}</a>
    <span class="m-langs">${langNav}</span>
    <a href="${up}assets/menu/yume-spa-menu-${lang}.pdf" download>${esc(t(lang, "mp.pdf"))}</a>
    <button type="button" onclick="window.print()">${esc(t(lang, "mp.print"))}</button>
  </nav>

  <main class="sheet">
    <header class="m-top">
      <img class="m-logo" src="${up}assets/img/logo-gold.svg" alt="" width="56" height="62">
      <p class="m-brand">Yume Beauty Spa &amp; Nail</p>
      <p class="m-kana">${esc(t(lang, "mp.kana"))}</p>
      <h1 class="m-title"><span>${esc(u.title)}</span></h1>
      <p class="m-meta">${esc(t(lang, "mp.loc"))}<span>·</span>${esc(t(lang, "mp.open"))}</p>
      <p class="m-meta">${esc(t(lang, "mp.hours"))}<span>·</span>${esc(t(lang, "mp.pay"))}</p>
      <p class="m-price-note">${esc(u.lead)}</p>
      <p class="m-price-note">${esc(u.extra)}</p>
    </header>

    ${MODEL_ON ? modelSection({ M, esc, escAttr, yen, lang, line: LINE }, "menu") : ""}
    ${coupon}
    ${toc}
    <p class="m-photo-note">${esc(u.photo)}</p>

    <div class="m-cats">
${cats}
${sets}
    </div>

    <footer class="m-foot">
      <div class="m-info">
        <p>${esc(t(lang, "mp.hours"))}</p>
        <p>${esc(t(lang, "mp.pay"))}</p>
        <p>${esc(t(lang, "mp.lang"))}</p>
      </div>
      <div class="m-contact">
        <p class="m-contact-h">${esc(t(lang, "mp.book"))}</p>
        ${Y.links && Y.links.line && !/XXXX/.test(Y.links.line) ? `<p><a href="${escAttr(Y.links.line)}" target="_blank" rel="noopener">LINE @534zwthb</a></p>` : ""}
        <p><a href="tel:+81${PHONE.slice(1).replace(/-/g, "")}">TEL ${PHONE}</a></p>
        <p><a href="mailto:${EMAIL}">${EMAIL}</a></p>
        <p class="m-url">${BASE.replace(/^https:\/\//, "").replace(/\/$/, "")}</p>
      </div>
      <p class="m-legal">${esc(t(lang, "menu.legal"))}</p>
    </footer>
  </main>
  ${quickbar}
<script src="${up}assets/js/stats.js" defer></script>
</body>
</html>
`;
}
