// Yume Spa – trang menu đầy đủ, mỗi ngôn ngữ một trang riêng (menu/, vi/menu/, en/menu/).
// Nguồn: assets/js/menu-data.js (bản nhân viên "新料金メニュー案", giám đốc duyệt 26/11/2026).
// Cách trình bày tham khảo trang tiệm trên Hot Pepper Beauty: クーポン (ưu đãi lần đầu) ở trên,
// rồi từng nhóm menu có ảnh mẫu, tên, thời gian, giá; ghi chú điều kiện ngay dưới nhóm.
// In: nhiều trang A4 (CSS @media print trong assets/css/menu.css).
// 21/12/2026 (giám đốc: "tính năng in menu trên website… ưu tiên chữ Nhật lớn + Việt nhỏ, chữ Nhật lớn + Anh nhỏ"):
//   menuPage("ja", { sub: "vi" | "en" }) → menu/ja-vi/, menu/ja-en/ (noindex, canonical về menu/): chữ Nhật như trang chính,
//   thêm dòng nhỏ ngôn ngữ phụ ở tên món, mô tả, 内容, tiêu đề nhóm và ghi chú (để tiệm in, không dẫn từ trang khách).
//   Nút "印刷・PDF" mở 3 tệp riêng từng tiếng do tools/menu-ban.mjs xuất: assets/menu/yume-spa-menu-ja.pdf, -vi.pdf, -en.pdf.

import { modelSection, modelHeadScript } from "./model-campaign.mjs";

const PHONE = "070-2813-6693";
const EMAIL = "booking.yumespa.takenotsuka@gmail.com";

// Mức chênh thật giữa hai gói (21/12/2026, giám đốc: "gói cao hơn chút mà thích, như mốc nạp trong game"): "＋¥3,850・＋30分". Không gõ tay ở đâu.
export function upText(M, lang, ref, up) {
  const get = (code) => { const [no, k] = code.split("-"), c = M.cats.find((x) => x.no === no); if (!c || !c.items[k - 1]) throw new Error("Không có mã " + code); return c.items[k - 1]; };
  const a = get(ref), b = get(up), y = a.price - b.price, m = (a.min || 0) - (b.min || 0);
  if (!(y > 0) || m < 0) throw new Error(`${ref} phải cao hơn ${up}`);
  const Y = "¥" + y.toLocaleString("en-US");
  return { ja: `＋${Y}${m ? `・＋${m}分` : ""}`, vi: `${Y}${m ? ` và ${m} phút` : ""}`, en: `${Y}${m ? ` and ${m} min` : ""}` }[lang];
}
// câu trong ô chọn gói: "＋¥3,850・＋30分で、…" / "Thêm ¥3,850 và 30 phút: …" / "¥3,850 and 30 min more: …"
export function stepHtml(M, lang, o, esc) {
  const k = esc(o.k[lang] != null ? o.k[lang] : o.k.ja);
  if (!o.up) return k;
  const x = esc(upText(M, lang, o.ref, o.up));
  return { ja: `<b>${x}で</b>、${k}`, vi: `<b>Thêm ${x}:</b> ${k}`, en: `<b>${x} more:</b> ${k}` }[lang];
}

export function menuPage(lang, { Y, M, t, esc, escAttr, yen, BASE, LANGS, MODEL_ON, sub }) {
  const here = LANGS.find((l) => l.code === lang);
  const up = sub ? "../../" : "../" + (here.dir ? "../" : "");
  // ngôn ngữ phụ (chữ nhỏ) cho bản in song ngữ
  const S = sub || "";
  const L2 = (o) => (S && o && o[S] && o[S] !== o.ja ? o[S] : "");
  const l2 = (o, cls = "") => { const x = L2(o); return x ? `<small class="m-l2${cls}">${esc(x)}</small>` : ""; };
  // ghi chú nhiều dòng: "\n" trong menu-data → <br> (mỗi dòng một ※, như menu tiệm)
  const br = (s) => esc(s).replace(/\n/g, "<br>");
  const p2 = (o, cls = "") => { const x = L2(o); return x ? `<p class="m-l2p${cls}">${br(x)}</p>` : ""; };
  const u2 = S ? M.ui[S] : null;
  const self = `${BASE}${here.dir}menu/`;
  const pageUrl = sub ? `${BASE}menu/ja-${sub}/` : self;
  const u = M.ui[lang];
  const L = (o) => (o && (o[lang] != null ? o[lang] : o.ja)) || "";
  const price = (it) => it.soon ? `<span class="m-soon">${esc(u.soon)}</span>`
    : it.free ? `<span class="m-free">${esc(u.free)}</span>`
    : it.ask ? `<span class="m-soon">${esc(u.ask)}</span>`
    : `${yen(it.price)}${it.from ? `<small>${esc(u.from.trim())}</small>` : ""}`;
  const fmtPrice = (it) => lang === "ja" ? price(it)
    : it.soon || it.free || it.ask ? price(it) : `${it.from ? `<small>${esc(u.from)}</small>` : ""}${yen(it.price)}`;

  const coupon = `<section class="m-coupon" id="coupon" aria-labelledby="coupon-h">
      <header class="m-sec-head"><h2 id="coupon-h">${esc(L(M.opening.t))}${l2(M.opening.t)}</h2></header>
      <ul class="m-coupons">${M.opening.items.map((it) =>
        `<li><span class="m-cn">${esc(L(it.n))}${l2(it.n)}</span><span class="m-cp">${yen(it.price)}</span></li>`).join("")}</ul>
      <p class="m-cond">${br(L(M.opening.cond))}</p>${p2(M.opening.cond, " m-cond")}
    </section>`;
  // Học sinh giảm 15% (giám đốc 21/12/2026) – khối riêng ngay dưới ưu đãi khai trương
  const student = M.student ? `<section class="m-student" id="student" aria-labelledby="student-h">
      <h2 id="student-h">${esc(L(M.student.t))}${l2(M.student.t)}</h2>
      <p class="m-cond">${br(L(M.student.cond))}</p>${p2(M.student.cond, " m-cond")}
    </section>` : "";

  // 3 nhóm lớn (giám đốc 2/12): ネイル / フェイシャル / ムダ毛ケア – nút lớn ở đầu trang, mỗi nhóm có mục lục nhỏ riêng.
  const byId = Object.fromEntries(M.cats.map((c) => [c.id, c]));
  const byCode = (code) => { const [no, k] = code.split("-"), x = M.cats.find((c) => c.no === no); if (!x || !x.items[k - 1]) throw new Error("Không có mã " + code); return x.items[k - 1]; };
  const toc = `<nav class="m-groups" id="groups" aria-label="${escAttr(u.pick)}">${M.groups.map((g) =>
    `<a href="#${g.id}"><b>${g.key}</b><span class="m-gt">${esc(L(g.t))}</span><small>${esc(L(g.d))}</small></a>`).join("")}` +
    `<a class="m-gset" href="#sets"><b>${M.sets.no}</b><span class="m-gt">${esc(L(M.sets.nav))}</span><small>${esc(L(M.sets.navd))} ${lang === "vi" ? "từ " : lang === "en" ? "from " : ""}${yen(Math.min(...M.sets.items.map((x) => x.price)))}${lang === "vi" || lang === "en" ? "" : "〜"}</small></a></nav>`;

  // Nhãn trên ảnh (18/12/2026): "nail" = 当店施術例, "artist" = ネイリスト作品 (thợ Yume làm, 24/12), "salon" = 店内, "illust" = hình vẽ (chú thích đã ghi), không ghi = ảnh minh họa → イメージ
  const ptag = (kind) => kind === "illust" ? "" : `<span class="m-ptag${kind ? "" : " is-stock"}">${esc(kind === "nail" ? u.real : kind === "artist" ? u.artist : kind === "salon" ? u.salon : u.stock)}</span>`;
  // 21/12/2026 (giám đốc: "không cảm thấy sự khác biệt… cứ chung chung"): món da mặt có key + diff trong menu-data.js
  // → câu của khách, thẻ vàng = các bước riêng của gói, một câu khác gói bên cạnh ở đâu, rồi toàn bộ các bước (chữ nhỏ).
  const diff = (it, ref, l) => esc(it.diff[l] != null ? it.diff[l] : it.diff.ja).replace("{up}", () => `<b>${esc(upText(M, l, ref, it.up))}</b>`);
  const facialText = (it, ref) => `<small class="m-say">${esc(L(it.pain))}</small>${l2(it.pain, " m-inc2")}` +
    `<span class="m-keys">${L(it.key).map((k) => `<i>${esc(k)}</i>`).join("")}</span>${S ? `<small class="m-l2 m-inc2">${esc(it.key[S].join(" · "))}</small>` : ""}` +
    `<small class="m-diff">${diff(it, ref, lang)}</small>${S ? `<small class="m-l2 m-inc2 m-diff2">${diff(it, ref, S)}</small>` : ""}` +
    `<small class="m-all">${esc(u.inc)}${lang === "ja" ? "：" : ": "}${esc(L(it.inc))}</small>`;
  const catHtml = (c) => {
    const photos = (c.photos || []).map(([img, cap, kind]) =>
      `<figure><img src="${up}assets/img/menu/${img}-360.webp" srcset="${up}assets/img/menu/${img}-360.webp 360w, ${up}assets/img/menu/${img}-720.webp 720w" sizes="(max-width: 640px) 42vw, 170px" width="360" height="450" loading="lazy" decoding="async" alt="${escAttr(L(cap))}">${ptag(kind)}<figcaption>${esc(L(cap))}</figcaption></figure>`).join("");
    // cột gói: c.courses = [[trường, trả bằng mấy lần, số lần]] (từ 21/12/2026: mọi gói = (giá × 0.88, làm tròn xuống ¥10) × số lần)
    const cc = c.courses || (c.course ? [["six", 5, 6]] : []);
    const cols = 2 + (c.time ? 1 : 0) + cc.length;
    // bảng có cả giá gói: ghi rõ cột đầu là giá 1 lần (giống menu để bàn)
    const one = (l) => cc.length ? { ja: "1回料金", vi: "Giá 1 lần", en: "1 visit" }[l] : M.ui[l].price;
    // 21/12/2026: chia không chẵn ghi 約 / khoảng / about (không dùng ≈); tiếng Anh: "¥4,400 per visit"
    const per = (v, n) => { const x = v / n; return (Number.isInteger(x) ? "" : { ja: "約", vi: "khoảng ", en: "about " }[lang]) + yen(Math.round(x)); };
    const perLine = (v, n) => lang === "en" ? `${per(v, n)} ${esc(u.per)}` : `${esc(u.per)} ${per(v, n)}`;
    const total = (v, from) => lang === "ja" ? `${yen(v)}${from ? "〜" : ""}` : `${from ? `<small>${esc(u.from)}</small>` : ""}${yen(v)}`;
    // sub: tiêu đề nhóm nhỏ (人気セット, 顔…) hiện trước món
    // mã dịch vụ <mục>-<thứ tự> (A1-1, C1-6…) để khách, nhân viên, LINE gọi đúng món
    // c.view: thứ tự HIỂN THỊ (chỉ số món, từ 0) khi cần xếp theo bậc mà không đổi mã cũ (vd B1: 40 / 60 / 90 / 120 phút); phải đủ mỗi món đúng 1 lần
    const order = c.view || c.items.map((_, k) => k);
    if (c.view && [...c.view].sort((x, y) => x - y).join() !== c.items.map((_, k) => k).join()) throw new Error(`${c.id}: view phải liệt kê mỗi món đúng 1 lần`);
    const rows = order.filter((i) => !c.items[i].hidden).map((i) => [c.items[i], i]).map(([it, i]) =>
      (it.sub ? `<tr class="m-sub${it.simg ? " has-img" : ""}"><th scope="colgroup" colspan="${cols}">${it.simg ? `<img class="m-subimg" src="${up}assets/img/menu/${it.simg}-360.webp" srcset="${up}assets/img/menu/${it.simg}-360.webp 360w, ${up}assets/img/menu/${it.simg}-720.webp 720w" sizes="110px" width="360" height="450" loading="lazy" decoding="async" alt="">` : ""}<span>${esc(L(it.sub))}${l2(it.sub)}</span></th></tr>` : "") +
      `<tr id="${c.no}-${i + 1}"${it.star ? ' class="is-star"' : ""}><th scope="row"><span class="m-no">${c.no}-${i + 1}</span>${esc(L(it.n))}${it.star ? ` <span class="m-star">${esc(u.star)}</span>` : ""}${it.isnew ? ` <span class="m-star m-new">NEW</span>` : ""}${S ? l2(it.n, " m-l2n") : it.en2 && lang !== "en" ? `<small class="m-en2">${esc(it.en2)}</small>` : ""}${it.key ? facialText(it, `${c.no}-${i + 1}`) : `${it.pain ? `<small class="m-pain"><b>${esc(u.pain)}</b>${esc(L(it.pain))}</small>${l2(it.pain, " m-inc2")}` : it.d ? `<small>${esc(L(it.d))}</small>${l2(it.d)}` : ""}${it.diff ? `<small class="m-diff">${diff(it, `${c.no}-${i + 1}`, lang)}</small>` : ""}${it.inc ? `<small class="m-inc"><b>${esc(it.pain ? u.care : u.inc)}</b>${esc(L(it.inc))}</small>${l2(it.inc, " m-inc2")}` : ""}${it.why ? `<small class="m-why"><b>${esc(u.why)}</b>${esc(L(it.why))}</small>${l2(it.why, " m-inc2")}` : ""}`}${c.time && it.min && cc.length ? `<small class="m-tm">${esc(it.min + u.min)}</small>` : ""}</th>` +
      (c.time ? `<td class="m-min">${it.min ? esc(it.min + u.min) : "—"}</td>` : "") +
      `<td class="m-price" data-l="${escAttr(it.free ? "" : one(lang))}">${fmtPrice(it)}</td>` +
      cc.map(([k, , n]) => `<td class="m-six" data-l="${escAttr(u[k])}">${it[k] ? `${total(it[k], it.from)}<small>${perLine(it[k], n)}</small>` : "—"}</td>`).join("") + `</tr>`).join("");
    // 21/12/2026 (giám đốc: "phải chỉ ra vấn đề cho khách – cách khắc phục – lý do chọn lựa"): món có steps (B3 プリヴェ) hiện thành thẻ
    // お悩み → 進め方 → 選ぶ理由 → giá. Tên, phút, giá lẻ lấy từ món gốc (ref); tổng giá lẻ phải khớp câu 単品合計 trong d.
    const isProg = c.items.some((it) => it.steps);
    const prog = !isProg ? "" : `<div class="m-progs">${c.items.map((it, i) => {
      const st = it.steps.map((x) => ({ ...x, it: byCode(x.ref) }));
      const n = st.reduce((a, x) => a + x.x, 0), sum = st.reduce((a, x) => a + x.x * x.it.price, 0);
      if (!it.d.ja.includes(yen(sum)) || !it.d.ja.includes(`全${n}回`)) throw new Error(`${c.no}-${i + 1}: 単品合計 ${yen(sum)} / ${n}回 không khớp d`);
      const p1 = Math.round(it.price * 0.35), tr = byCode(it.trial);
      return `<article class="m-prog"><p class="m-prog-tag">${esc(L(it.tag))}${l2(it.tag)}</p>
        <h4><span class="m-no">${c.no}-${i + 1}</span>${esc(L(it.n))}${S ? l2(it.n) : lang !== "en" ? `<small class="m-en2">${esc(it.en2)}</small>` : ""}</h4>
        <dl><dt>${esc(u.pain)}</dt><dd>${esc(L(it.pain))}${l2(it.pain)}</dd>
        <dt>${esc(u.flow)}</dt><dd><ul class="m-steps">${st.map((x) => `<li><b>${x.x}<i>${esc(u.times)}</i></b><span>${esc(L(x.it.n))}<em>${esc(x.it.min + u.min)}</em><small>${esc(L(x.t))}</small>${l2(x.t)}</span></li>`).join("")}</ul></dd>
        <dt>${esc(u.why)}</dt><dd>${esc(L(it.why))}${l2(it.why)}</dd></dl>
        <div class="m-prog-price"><p><strong>${yen(it.price)}</strong><span>${perLine(it.price, n)}</span></p><small>${esc(L(it.d))}${l2(it.d)}</small>
        <ul><li>${esc(u.pay1)} <b>${yen(p1)}</b></li><li>${esc(u.pay2)} <b>${yen(it.price - p1)}</b></li></ul></div>
        <p class="m-try">${esc(u.try1)}${lang === "ja" ? "：" : ": "}${it.trial} ${esc(L(tr.n))} ${yen(tr.price)}</p></article>`;
    }).join("")}</div>`;
    const side = c.photos && c.photos.length > 0 && c.photos.length <= 2;
    return `<section class="m-cat${c.compact ? " is-compact" : ""}${side ? " is-side" : ""}${cc.length ? " has-six" : ""}${cc.length > 1 ? " has-six2" : ""}${!isProg && c.items.some((it) => it.pain) ? " is-long" : ""}" id="${c.id}" aria-labelledby="${c.id}-h">
      <header class="m-sec-head"><p class="m-en"><b>${c.no}</b></p><h3 id="${c.id}-h">${esc(L(c.t))}${l2(c.t)}</h3></header>
      ${c.lead ? `<p class="m-lead2 m-catlead">${br(L(c.lead))}</p>${p2(c.lead, " m-catlead")}` : ""}
      ${photos ? `<div class="m-photos">${photos}</div>` : ""}
      <div class="m-body">${isProg ? prog : `<table class="m-table"><thead><tr><th scope="col"></th>${c.time ? `<th scope="col" class="m-min-h">${esc(u.time)}${S ? `<small class="m-l2">${esc(u2.time)}</small>` : ""}</th>` : ""}<th scope="col">${esc(one(lang))}${S ? `<small class="m-l2">${esc(one(S))}</small>` : ""}</th>${cc.map(([k]) => `<th scope="col">${esc(u[k])}${S ? `<small class="m-l2">${esc(u2[k])}</small>` : ""}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table>`}
      ${c.note ? `<p class="m-note">${br(L(c.note))}</p>${p2(c.note, " m-note")}` : ""}</div>
    </section>`;
  };
  // Chọn gói theo câu tả da (menu-data.js faceFinder), đứng đầu nhóm B: mỗi gói ghi điều chỉ gói đó có, bấm là tới đúng dòng giá
  const F = M.faceFinder;
  const finder = `<section class="m-find" id="face-finder" aria-labelledby="face-finder-h"><h3 id="face-finder-h">${esc(L(F.t))}${l2(F.t)}</h3>
      <p class="m-find-lead">${esc(L(F.lead))}${l2(F.lead)}</p>
      ${F.items.map((x, i) => {
    const opts = x.opts.map((o) => ({ ...o, it: byCode(o.ref) }));
    const low = Math.min(...opts.map((o) => o.it.price));
    const p = opts.length < 2 ? yen(low) : lang === "ja" ? `${yen(low)}<small>〜</small>` : `<small>${esc(u.from)}</small>${yen(low)}`;
    return `<details name="m-fq"${i ? "" : " open"}><summary><img src="${up}assets/img/menu/${x.img}-360.webp" width="360" height="450" loading="lazy" decoding="async" alt=""><span class="m-find-q"><b>${esc(L(x.tag))}${l2(x.tag)}</b><span>${esc(L(x.q))}</span></span><span class="m-find-from">${p}</span></summary>
        <div><p>${esc(L(x.a))}</p>
        <ul>${opts.map((o) => `<li><a href="#${o.ref}"><b>${esc(L(o.it.n))}</b><span class="m-find-min">${esc(o.it.min + u.min)}</span><span class="m-find-yen">${yen(o.it.price)}</span><small>${stepHtml(M, lang, o, esc)}</small></a></li>`).join("")}</ul></div></details>`;
  }).join("\n      ")}
    </section>`;
  const cats = M.groups.map((g) => {
    const list = g.cats.map((id) => byId[id]).filter(Boolean);
    const sub = list.length > 1 ? `<nav class="m-toc" aria-label="${escAttr(L(g.t))}">${list.map((c) =>
      `<a href="#${c.id}"><b>${c.no}</b>${esc(L(c.t))}</a>`).join("")}</nav>` : "";
    return `<section class="m-group" id="${g.id}" aria-labelledby="${g.id}-h">
      <header class="m-group-head"><span class="m-gkey" aria-hidden="true">${g.key}</span><div><h2 id="${g.id}-h">${esc(L(g.t))}${l2(g.t)}</h2></div></header>${g.guide && !S ? `
      <p class="m-guide"><a class="guide-btn" href="${up}${here.dir}guide/${g.guide.slug}/">${esc(L(g.guide)).replace(/^(.*?[？?])\s*(.+)$/, "<b>$1</b> <span>$2</span>")}</a></p>` : ""}
      ${g.promo ? `<p class="m-promo">${br(L(g.promo))}</p>${p2(g.promo)}` : ""}
      ${sub}${g.id === "g-facial" ? "\n      " + finder : ""}
${list.map(catHtml).join("\n")}
    </section>`;
  }).join("\n");

  const setOrder = M.sets.view || M.sets.items.map((_, k) => k);
  if ([...setOrder].sort((x, y) => x - y).join() !== M.sets.items.map((_, k) => k).join()) throw new Error("sets: view phải liệt kê mỗi set đúng 1 lần");
  const sets = `<section class="m-cat m-sets" id="sets" aria-labelledby="sets-h">
      <header class="m-sec-head"><p class="m-en"><b>${M.sets.no}</b></p><h2 id="sets-h">${esc(L(M.sets.t))}${l2(M.sets.t)}</h2></header>
      <p class="m-lead2">${esc(L(M.sets.note))}</p>${p2(M.sets.note)}
      <ul class="m-setlist">${setOrder.map((i) => [M.sets.items[i], i]).map(([it, i]) =>
        `<li><p class="m-sn"><span class="m-no">${M.sets.no}-${i + 1}</span>${esc(L(it.n))}${l2(it.n)}</p><p class="m-sd">${esc(L(it.d))}${l2(it.d)}</p><p class="m-sp">${it.ask ? `<span class="m-setp"><b>${esc(u.ask)}</b></span>` : `<span class="m-sum">${esc(u.sum)} ${yen(it.sum)}</span><span class="m-setp">${esc(u.setp)} <b>${yen(it.price)}</b></span>`}</p></li>`).join("")}</ul>
    </section>`;

  const LINE = Y.links && Y.links.line && !/XXXX/.test(Y.links.line) ? Y.links.line : "";
  // Thanh menu cố định dưới màn hình điện thoại – cùng 4 mục với trang chủ, giữ ngôn ngữ của trang (18/12/2026)
  const qb = (k) => t(lang, k);
  const quickbar = `<nav class="m-quickbar" aria-label="Quick links">
    <a class="qb-menu" href="#groups">${esc(qb("qb.menu"))}</a>
    <a class="qb-book" href="${up}${here.dir}#booking">${esc(qb("cta.web"))}</a>
    <a href="${up}${here.dir}#access">${esc(qb("qb.access"))}</a>
    ${LINE ? `<a class="qb-line" href="${escAttr(LINE)}" target="_blank" rel="noopener">${esc(qb("qb.line"))}</a>` : ""}
  </nav>`;
  const alternates = LANGS.map((l) => `  <link rel="alternate" hreflang="${l.hreflang}" href="${BASE}${l.dir}menu/">`).join("\n");
  const langNav = LANGS.map((l) => `<a href="${up}${l.dir}menu/"${l.code === lang ? ' aria-current="page"' : ""}>${{ ja: "日本語", vi: "Tiếng Việt", en: "English" }[l.code]}</a>`).join("");
  // Tiêu đề trên Google phải có tên ga và đủ 3 dịch vụ (29/12/2026: tìm "竹ノ塚 フェイシャル", "竹ノ塚 脱毛" không ra quán). Chữ trên trang giữ nguyên.
  const seo = { ja: { t: "竹ノ塚のネイル・フェイシャル・脱毛 メニュー・料金", d: "竹ノ塚駅東口から徒歩1分。ジェルネイル、定額デザイン、長さ出し、フットネイル、フェイシャル、光脱毛（女性・メンズ・キッズ）の料金と所要時間の一覧です。表示価格はすべて税込です。" },
    vi: { t: "Bảng giá nail, chăm sóc da mặt, triệt lông ở Takenotsuka (Adachi, Tokyo)", d: "Cách cửa Đông ga Takenotsuka 1 phút đi bộ. Giá và thời gian của nail gel, thiết kế trọn gói, nối dài, móng chân, chăm sóc da mặt và triệt lông bằng ánh sáng (nữ, nam, trẻ em). Giá đã gồm thuế." },
    en: { t: "Nail, facial and hair removal prices in Takenotsuka (Adachi, Tokyo)", d: "1 minute on foot from Takenotsuka Station East Exit. Prices and times for gel nails, set-price designs, extensions, foot nails, facials and light hair removal (women, men, kids). All prices include tax." } }[lang];
  const title = `${sub ? u.title : seo.t}${sub ? { vi: "（日本語・Tiếng Việt）", en: "（日本語・English）" }[sub] : ""}｜Yume Beauty Spa & Nail`;
  // Nút "印刷・PDF" (giám đốc 21/12: "chia riêng hẳn ra các tiếng cho chuyên nghiệp"): mỗi tiếng một tệp PDF riêng,
  // tiếng của trang đang xem đứng đầu. Bản song ngữ (menu/ja-vi, ja-en) chỉ còn để tiệm in, không dẫn từ trang khách.
  const PM = {
    ja: { btn: "印刷・PDF", pdf: "メニューをダウンロード（PDF）", here: "このページを印刷" },
    vi: { btn: "In · PDF", pdf: "Tải menu (PDF)", here: "In trang này" },
    en: { btn: "Print · PDF", pdf: "Download the menu (PDF)", here: "Print this page" },
  }[lang];
  const pdfLangs = [lang, ...LANGS.map((l) => l.code).filter((c) => c !== lang)];
  const printMenu = `<details class="m-printmenu"><summary>${esc(PM.btn)}</summary><div class="m-pm-panel">
      <p class="m-pm-h">${esc(PM.pdf)}</p>
      ${pdfLangs.map((c) => `<a href="${up}assets/menu/yume-spa-menu-${c}.pdf" target="_blank" rel="noopener" lang="${c}">${{ ja: "日本語", vi: "Tiếng Việt", en: "English" }[c]}</a>`).join("")}
      <button type="button" onclick="window.print()">${esc(PM.here)}</button>
    </div></details>`;

  return `<!doctype html>
<!-- Tệp này do tools/build.mjs (tools/menu-page.mjs) tạo ra. Đừng sửa tay: sửa assets/js/menu-data.js rồi chạy node tools/build.mjs -->
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${escAttr(seo.d)}">
  <meta property="og:title" content="${escAttr(title)}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="${BASE}assets/img/menu/yume-n-pearl-stone-720.webp">
  <meta property="og:url" content="${pageUrl}">${sub ? `
  <meta name="robots" content="noindex">` : ""}
${MODEL_ON ? modelHeadScript(M) : ""}  <script>if(location.protocol==="http:"&&/(^|\\.)yumebeautyspa\\.com$/.test(location.hostname))location.replace("https:"+location.href.slice(5));</script>
  <link rel="canonical" href="${self}">
${sub ? "" : alternates}
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" href="${up}assets/img/icon-32.png" sizes="32x32">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=${lang === "vi" ? "Noto+Serif:wght@500;600;700" : "Shippori+Mincho:wght@400;500;600"}&family=Noto+Sans+JP:wght@400;500;700&family=Noto+Sans:wght@400;500;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${up}assets/css/menu.css">
  <link rel="stylesheet" href="${up}assets/css/model.css">
</head>
<body class="lang-${lang}${sub ? ` has-l2 l2-${sub}` : ""}">
  <nav class="m-tools" aria-label="tools">
    <a href="${up}${here.dir}">${esc(t(lang, "mp.back"))}</a>
    <span class="m-langs">${langNav}</span>
    ${printMenu}
  </nav>${sub ? `
  <script>if(location.hash==="#print"){history.replaceState(null,"",location.pathname);addEventListener("load",function(){(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){setTimeout(function(){print()},400)})})}</script>` : ""}

  <main class="sheet">
    <header class="m-top">
      <img class="m-logo" src="${up}assets/img/icon-gold.svg" alt="" width="56" height="56">
      <p class="m-brand">Yume Beauty Spa &amp; Nail</p>
      ${t(lang, "mp.kana") ? `<p class="m-kana">${esc(t(lang, "mp.kana"))}</p>` : ""}
      <h1 class="m-title"><span>${esc(u.title)}</span></h1>
      <p class="m-meta">${esc(t(lang, "mp.loc"))}<span>${lang === "ja" ? "｜" : "·"}</span>${esc(t(lang, "mp.open"))}</p>
      <p class="m-meta m-hours">${esc(t(lang, "mp.hours"))}</p>
      <p class="m-price-note">${esc(u.lead)}</p>
      <p class="m-price-note">${esc(u.extra)}</p>
      ${S ? `<p class="m-l2p m-center">${esc(u2.title)} · ${esc(t(S, "mp.hours"))} · ${esc(u2.lead)}</p>` : ""}
    </header>

    ${MODEL_ON ? modelSection({ M, esc, escAttr, yen, lang, line: LINE }, "menu") : ""}
    ${coupon}
    ${student}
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
        ${S ? `<p class="m-l2p">${esc(t(S, "mp.hours"))} · ${esc(t(S, "mp.pay"))}</p>` : ""}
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
