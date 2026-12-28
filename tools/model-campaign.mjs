// Yume Spa – mục "期間限定 ネイルモデル募集" (giám đốc 18/12/2026). Dữ liệu: cat id "model" trong assets/js/menu-data.js.
// Dùng chung cho trang chủ (tools/build.mjs) và trang menu/ (tools/menu-page.mjs).
//
// Tự ẩn khi hết hạn, hai lớp:
//   1. Lúc dựng: ngày (giờ Nhật) > period[1] → không đưa mục này ra HTML (modelOn = false), các phần thay thế (.js-model-alt) hiện bình thường.
//      Thử: node tools/build.mjs --today=2027-02-19   (chỉ để xem, đừng commit bản dựng thử)
//   2. Trên máy khách: script đầu trang so ngày giờ Nhật, quá hạn thì thêm class "model-off" vào <html>
//      → CSS ẩn mọi .js-model, hiện .js-model-alt. Thử trong console: Date.now = () => Date.parse("2027-02-19T09:00:00+09:00"); YUME_MODEL_CHECK()

// Tạm ngưng (pause trong menu-data.js, giám đốc 28/12/2026): mục vẫn nằm trong HTML nhưng <html> mang sẵn class "model-off" nên bị ẩn;
//   script đầu trang so ngày rồi tự hiện lại sau ngày cuối. Giá làm mẫu không đưa vào dữ liệu có cấu trúc cho tới lần dựng sau đó.

export function jstToday(argv = process.argv) {
  const a = argv.find((x) => x.startsWith("--today="));
  if (a) return a.slice(8);
  return new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
}

export const modelCat = (M) => (M.cats || []).find((c) => c.id === "model" && c.campaign && Array.isArray(c.period));
export const modelOn = (M, today) => { const c = modelCat(M); return !!(c && today <= c.period[1]); };

export const modelPaused = (M, today) => { const p = modelCat(M)?.pause; return !!(p && today >= p[0] && today <= p[1]); };

// Script nhỏ đặt trong <head>: chạy trước khi vẽ trang nên không nháy. CSS: style.css / menu.css (.model-off …).
export function modelHeadScript(M) {
  const c = modelCat(M);
  if (!c) return "";
  return `  <script>window.YUME_MODEL_UNTIL=${JSON.stringify(c.period[1])};window.YUME_MODEL_PAUSE=${JSON.stringify(c.pause || null)};(window.YUME_MODEL_CHECK=function(){var d=new Date(Date.now()+324e5).toISOString().slice(0,10);document.documentElement.classList.toggle("model-off",d>window.YUME_MODEL_UNTIL||!!(window.YUME_MODEL_PAUSE&&d>=window.YUME_MODEL_PAUSE[0]&&d<=window.YUME_MODEL_PAUSE[1]))})();</script>\n`;
}

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export function untilShort(lang, iso) {
  const [, m, d] = iso.split("-").map(Number);
  return lang === "ja" ? `${m}月${d}日まで` : lang === "vi" ? `đến ${d}/${m}` : `until ${d} ${MON[m - 1]}`;
}

// "（チップ代は含みません）" (ja) / " (chưa gồm tiền nối tip)" (vi/en): ngoặc và chữ thường theo ngôn ngữ
const paren = (lang, s) => lang === "ja" ? `（${s}）` : ` (${s.charAt(0).toLowerCase()}${s.slice(1)})`;
const colon = (lang) => lang === "ja" ? "：" : ": ";

function parts(c) {
  const star = c.items.find((it) => it.star);
  const main = c.items.filter((it) => !it.star && !it.addon);
  const min = Math.min(...c.items.filter((it) => !it.addon).map((it) => it.price));
  return { star, main, min };
}

// h = { esc, yen, lang } → giá "¥5,500〜" (ja) / "từ ¥5,500" (vi) / "from ¥5,500" (en)
function money(h, n, from = true) {
  const u = h.M.ui[h.lang];
  return h.lang === "ja" ? `${h.yen(n)}${from ? "<small>〜</small>" : ""}` : `${from ? `<small>${h.esc(u.from)}</small>` : ""}${h.yen(n)}`;
}

// Dải chữ trên cùng trang chủ
export function modelTopbar(h) {
  const c = modelCat(h.M); const { star } = parts(c); const L = (o) => (o && (o[h.lang] ?? o.ja)) || "";
  const price = h.lang === "ja" ? `${h.yen(star.price)}〜` : `${h.M.ui[h.lang].from}${h.yen(star.price)}`;
  return `<a class="topbar topbar-model js-model" href="#model"><span class="tb-long">${h.esc(L(c.title))}</span><span class="tb-short">${h.esc(L(c.t))}</span>${h.lang === "ja" ? "｜" : " | "}${h.esc(L(star.s))} ${h.esc(price)}${h.esc(paren(h.lang, L(star.sd)))}${h.lang === "ja" ? "・" : " · "}${h.esc(untilShort(h.lang, c.period[1]))}</a>`;
}

// Ô giá nổi bật trong cột chữ của ảnh lớn (19/12/2026, thay nhãn tròn trên ảnh – ChatGPT YUME-OPEN-02: không đặt giá ¥2,500
// ngay trên ảnh mẫu có đá/parts). Hai dòng: giá thấp nhất (シンプル) và món nổi bật (ジェルのせ放題, チップ代別).
export function modelHero(h) {
  const c = modelCat(h.M); const { star, min } = parts(c); const L = (o) => (o && (o[h.lang] ?? o.ja)) || "";
  const cheap = c.items.find((it) => !it.addon && it.price === min);
  const name = h.lang === "ja" ? L(c.title).replace(L(c.badge), "").trim() : L(c.t);
  return `<a class="hero-model js-model" href="#model"><span class="hm-tag">${h.esc(L(c.badge))}</span>` +
    `<span class="hm-name">${h.esc(name)}<small>${h.esc(untilShort(h.lang, c.period[1]))}</small></span>` +
    `<span class="hm-row"><em>${h.esc(L(cheap.s))}</em><strong>${money(h, cheap.price)}</strong></span>` +
    `<span class="hm-row hm-star"><em>${h.esc(L(star.s))}</em><strong>${money(h, star.price)}</strong><small>${h.esc(paren(h.lang, L(c.hb)).trim())}</small></span>` +
    `<i aria-hidden="true">→</i></a>`;
}

// Nhãn tròn trên ảnh lớn đầu trang chủ (từ 19/12/2026 không dùng trên trang chủ – xem modelHero)
export function modelBadge(h) {
  const c = modelCat(h.M); const { star } = parts(c); const L = (o) => (o && (o[h.lang] ?? o.ja)) || "";
  return `<a class="hero-badge is-model js-model" href="#model"><span>${h.esc(L(c.t))}</span><em>${h.esc(L(star.s))}</em><strong>${money(h, star.price)}</strong><small>${h.esc(L(c.hb))}</small></a>`;
}

// Ô "ネイルモデル" trong khối menu chính dưới ảnh lớn
export function modelTile(h) {
  const c = modelCat(h.M); const { star, min } = parts(c); const L = (o) => (o && (o[h.lang] ?? o.ja)) || "";
  return `<li class="mm-model js-model"><a href="#model"><span class="mm-tag">${h.esc(L(c.badge))}</span>` +
    `<b>${h.esc(L(c.t))}</b><span class="mm-d">${h.esc(L(star.s))} ${money(h, star.price)}${h.esc(paren(h.lang, L(star.sd)))}</span>` +
    `<strong>${money(h, min)}</strong><i aria-hidden="true">→</i></a></li>`;
}

// Mục đầy đủ. page: "home" (trang chủ) | "menu" (trang menu/, có mã A10-1… và liên kết tới bảng tháo gel)
export function modelSection(h, page) {
  const c = modelCat(h.M); const { star, main } = parts(c); const u = h.M.ui[h.lang];
  const L = (o) => (o && (o[h.lang] ?? o.ja)) || "";
  const code = (it) => page === "menu" ? `<span class="model-no">${c.no}-${c.items.indexOf(it) + 1}</span>` : "";
  const offHref = page === "menu" ? "#off" : "menu/#off";
  const tip = c.items.find((it) => it.addon);
  const cond = c.cond.map((x) => `<li>${h.esc(L(x))}${x.off ? ` <a href="${offHref}">${h.esc(u.offlink)}</a>` : ""}</li>`).join("");
  const line = h.line ? `<a class="btn model-line" href="${h.escAttr(h.line)}" target="_blank" rel="noopener">${h.esc(L(c.cta))}</a>` : "";
  const more = page === "home" ? `<a class="btn btn-ghost-dark model-more" href="menu/#model">${h.esc(u.more)}</a>` : "";
  return `<section class="model model-${page} js-model" id="model" aria-labelledby="model-title">
    <div class="model-wrap">
      <header class="model-head">
        <p class="model-badge"><span>${h.esc(L(c.badge))}</span></p>
        <h2 id="model-title">${h.esc(L(c.title))}</h2>
        <p class="model-period">${h.esc(L(c.periodText))}</p>
        <p class="model-lead">${h.esc(L(c.lead))}${h.lang === "ja" ? "" : " "}${h.esc(L(c.who))}</p>
      </header>
      <div class="model-body">
        <article class="model-star" aria-labelledby="model-star-h">
          <p class="model-rec">${h.esc(u.rec)}</p>
          <h3 id="model-star-h">${code(star)}${h.esc(L(star.s))}</h3>
          <p class="model-sd">${h.esc(L(star.sd))}</p>
          <p class="model-price">${money(h, star.price)}</p>
          <p class="model-dur">${h.esc(u.dur)}${colon(h.lang)}${h.esc(L(star.dur))}</p>
          <p class="model-scope">${h.esc(L(c.scope))}</p>
        </article>
        <ul class="model-items">${main.map((it) =>
          `<li><span class="mi-n">${code(it)}${h.esc(L(it.s))}</span><span class="mi-t">${h.esc(u.dur)}${colon(h.lang)}${h.esc(L(it.dur))}</span><span class="mi-p">${money(h, it.price)}</span></li>`).join("")}` +
          (tip ? `<li class="mi-tip"><span class="mi-n">${code(tip)}${h.esc(L(c.tipNote))}</span></li>` : "") + `</ul>
      </div>
      <ul class="model-cond">${cond}</ul>
      <p class="model-book">${h.esc(L(c.book))}</p>
      <p class="model-actions">${line}${more}</p>
    </div>
  </section>`;
}

// Dữ liệu có cấu trúc: thêm các món làm mẫu vào OfferCatalog, có ngày hết hạn
export function modelOffers(h) {
  const c = modelCat(h.M); const L = (o) => (o && (o[h.lang] ?? o.ja)) || "";
  return {
    "@type": "OfferCatalog", name: L(c.title),
    itemListElement: c.items.filter((it) => !it.addon).map((it) => ({
      "@type": "Offer", itemOffered: { "@type": "Service", name: L(it.n) }, validFrom: c.period[0], priceValidUntil: c.period[1],
      priceSpecification: { "@type": "PriceSpecification", price: it.price, priceCurrency: "JPY", valueAddedTaxIncluded: true, minPrice: it.price }
    }))
  };
}
