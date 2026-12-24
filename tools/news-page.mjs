// Yume Spa – trang "美容コラム / Tin làm đẹp / Beauty notes", mỗi ngôn ngữ một trang riêng:
//   news/ (danh sách) + news/<slug>/ (bài), vi/news/…, en/news/…
// Nguồn: src/news.json (chữ) + assets/js/menu-data.js (giá: mã {op0}…, {opening-list}, {min:hand.1}).
// Gọi từ tools/build.mjs; không sửa tay các tệp dựng ra.
import fs from "node:fs";
import path from "node:path";

const UI = {
  ja: { title: "美容コラム", lead: "ネイルと手元のケアのコツ、サロンからのお知らせをお届けします。", home: "ホーム", back: "トップページへ",
        all: "記事一覧", photo: "※写真はイメージです", artist: "当店ネイリストの施術例", cta: "ご予約・ご相談", web: "WEB予約", line: "LINEでご相談", menu: "メニュー・料金を見る",
        more: "ほかの記事", read: "続きを読む", hours: "竹ノ塚駅東口 徒歩1分｜毎日10:00〜22:00（最終受付20:30）" },
  vi: { title: "Tin làm đẹp", lead: "Mẹo chăm sóc móng và đôi tay, cùng tin mới từ tiệm Yume.", home: "Trang chủ", back: "Về trang chủ",
        all: "Tất cả bài viết", photo: "Ảnh minh họa", artist: "Mẫu thợ Yume đã làm", cta: "Đặt lịch · Hỏi đáp", web: "Đặt lịch online", line: "Nhắn LINE", menu: "Xem bảng giá",
        more: "Bài khác", read: "Đọc tiếp", hours: "Ga Takenotsuka cửa Đông, đi bộ 1 phút · Mỗi ngày 10:00–22:00 (khách cuối 20:30)" },
  en: { title: "Beauty notes", lead: "Nail and hand care tips, and news from the salon.", home: "Home", back: "Back to home",
        all: "All articles", photo: "Photo for illustration", artist: "By our nail artists", cta: "Booking & questions", web: "Book online", line: "Message us on LINE", menu: "See menu & prices",
        more: "More articles", read: "Read more", hours: "1 min from Takenotsuka Station East Exit · Daily 10:00–22:00 (last entry 20:30)" }
};
const LANG_NAME = { ja: "日本語", vi: "Tiếng Việt", en: "English" };

function fmtDate(iso, lang) {
  const [y, m, d] = iso.split("-").map(Number);
  if (lang === "ja") return `${y}年${m}月${d}日`;
  if (lang === "vi") return `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${y}`;
  return `${d} ${["January","February","March","April","May","June","July","August","September","October","November","December"][m - 1]} ${y}`;
}

export function newsPages(ROOT, { Y, M, esc, escAttr, yen, BASE, LANGS }) {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, "src/news.json"), "utf8"));
  const arts = [...data.articles].sort((a, b) => b.date.localeCompare(a.date));
  const LINE = Y.links && Y.links.line && !/XXXX/.test(Y.links.line) ? Y.links.line : "";
  const out = new Map();

  // Thay mã giá/thời gian bằng số trong menu-data.js (chuỗi đã escape; mã không chứa ký tự HTML).
  const tok = (s) => String(s)
    .replace(/\{op(\d)\}/g, (_, i) => { const it = M.opening.items[+i]; if (!it) throw new Error("news.json: không có {op" + i + "}"); return yen(it.price); })
    .replace(/\{min:([a-z]+)\.(\d+)\}/g, (_, c, i) => { const it = (M.cats.find((x) => x.id === c) || { items: [] }).items[+i]; if (!it || !it.min) throw new Error("news.json: không có {min:" + c + "." + i + "}"); return String(it.min); });

  for (const l of LANGS) {
    const lang = l.code, u = UI[lang];
    const L = (o) => (o && (o[lang] != null ? o[lang] : o.ja)) || "";
    const block = (b, up) => {
      if (typeof b === "string") {
        if (b === "{opening-list}") return `<ul class="n-prices">${M.opening.items.map((it) =>
          `<li><span>${esc(L(it.n))}</span><b>${yen(it.price)}</b></li>`).join("")}</ul>`;
        return `<p>${tok(esc(b))}</p>`;
      }
      if (b.h) return `<h2>${tok(esc(b.h))}</h2>`;
      if (b.ul) return `<ul>${b.ul.map((x) => `<li>${tok(esc(x))}</li>`).join("")}</ul>`;
      if (b.ol) return `<ol>${b.ol.map((x) => `<li>${tok(esc(x))}</li>`).join("")}</ol>`;
      return "";
    };
    const head = (title, desc, self, alt, up, img, extra) => `<!doctype html>
<!-- Tệp này do tools/build.mjs (tools/news-page.mjs) tạo ra. Đừng sửa tay: sửa src/news.json rồi chạy node tools/build.mjs -->
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${escAttr(desc)}">
  <meta property="og:title" content="${escAttr(title)}">
  <meta property="og:description" content="${escAttr(desc)}">
  <meta property="og:type" content="${extra ? "article" : "website"}">
  <meta property="og:image" content="${BASE}assets/img/menu/${img}-720.webp">
  <meta property="og:url" content="${self}">
  <script>if(location.protocol==="http:"&&/(^|\\.)yumebeautyspa\\.com$/.test(location.hostname))location.replace("https:"+location.href.slice(5));</script>
  <link rel="canonical" href="${self}">
${LANGS.map((a) => `  <link rel="alternate" hreflang="${a.hreflang}" href="${BASE}${a.dir}${alt}">`).join("\n")}
  <link rel="alternate" hreflang="x-default" href="${BASE}${alt}">
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" href="${up}assets/img/icon-32.png" sizes="32x32">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=${lang === "vi" ? "Noto+Serif:wght@600;700" : "Shippori+Mincho:wght@700"}&family=Noto+Sans+JP:wght@400;700&family=Noto+Sans:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${up}assets/css/news.css">
${extra || ""}</head>
<body class="lang-${lang}">`;
    const tools = (up, alt) => `
  <nav class="n-tools" aria-label="tools">
    <a href="${up}${l.dir}">${esc(u.back)}</a>
    <span class="n-langs">${LANGS.map((a) => `<a href="${up}${a.dir}${alt}"${a.code === lang ? ' aria-current="page"' : ""}>${LANG_NAME[a.code]}</a>`).join("")}</span>
    <a href="${up}${l.dir}menu/">${esc(u.menu)}</a>
  </nav>`;
    const cta = (up) => `
    <aside class="n-cta" aria-label="${escAttr(u.cta)}">
      <p class="n-cta-h">${esc(u.cta)}</p>
      <p class="n-cta-sub">${esc(u.hours)}</p>
      <p class="n-cta-btns"><a class="n-btn" href="${up}${l.dir}#booking">${esc(u.web)}</a>${LINE ? `<a class="n-btn n-line" href="${escAttr(LINE)}" target="_blank" rel="noopener">${esc(u.line)} @534zwthb</a>` : ""}<a class="n-btn n-ghost" href="${up}${l.dir}menu/">${esc(u.menu)}</a></p>
    </aside>`;
    const card = (a, href, up) => `<li class="n-card"><a href="${href}">
        <img src="${up}assets/img/menu/${a.img}-360.webp" srcset="${up}assets/img/menu/${a.img}-360.webp 360w, ${up}assets/img/menu/${a.img}-720.webp 720w" sizes="(max-width: 640px) 34vw, 180px" width="360" height="450" loading="lazy" decoding="async" alt="">
        <span class="n-card-body"><span class="n-meta"><span class="n-cat">${esc(L(data.cats[a.cat]))}</span><time datetime="${a.date}">${fmtDate(a.date, lang)}</time></span>
        <b>${tok(esc(L(a.title)))}</b><span class="n-desc">${tok(esc(L(a.desc)))}</span></span></a></li>`;

    // Danh sách bài
    {
      const up = "../" + (l.dir ? "../" : "");
      const self = `${BASE}${l.dir}news/`;
      const title = `${u.title}｜Yume Beauty Spa & Nail`;
      const ld = { "@context": "https://schema.org", "@type": "Blog", name: u.title, inLanguage: lang, url: self,
        publisher: { "@type": "Organization", name: "Yume Beauty Spa & Nail", logo: { "@type": "ImageObject", url: `${BASE}assets/img/logo.png` } },
        blogPost: arts.map((a) => ({ "@type": "BlogPosting", headline: tok(L(a.title)), url: `${self}${a.slug}/`, datePublished: a.date })) };
      out.set(`${l.dir}news/index.html`, head(title, u.lead, self, "news/", up, arts[0].img,
        `  <script type="application/ld+json">\n${JSON.stringify(ld, null, 2)}\n  </script>\n`) + tools(up, "news/") + `
  <main class="n-sheet">
    <header class="n-top">
      <img class="n-logo" src="${up}assets/img/logo-gold.svg" alt="" width="52" height="58">
      <p class="n-brand">Yume Beauty Spa &amp; Nail</p>
      <h1 class="n-title"><span>${esc(u.title)}</span></h1>
      <p class="n-lead">${esc(u.lead)}</p>
    </header>
    <ul class="n-list">
      ${arts.map((a) => card(a, `${a.slug}/`, up)).join("\n      ")}
    </ul>
    ${arts.some((a) => !a.real && !a.artist) ? `<p class="n-photo">${esc(u.photo)}</p>` : ""}
${cta(up)}
  </main>
<script src="${up}assets/js/stats.js" defer></script>
</body>
</html>
`);
    }

    // Từng bài
    for (const a of arts) {
      const up = "../../" + (l.dir ? "../" : "");
      const self = `${BASE}${l.dir}news/${a.slug}/`;
      const h1 = tok(L(a.title)), desc = tok(L(a.desc));
      const title = `${h1}｜${u.title}｜Yume Beauty Spa & Nail`;
      const ld = [
        { "@context": "https://schema.org", "@type": "BlogPosting", headline: h1, description: desc, inLanguage: lang,
          datePublished: a.date, dateModified: a.updated || a.date, image: `${BASE}assets/img/menu/${a.img}-720.webp`,
          mainEntityOfPage: self, author: { "@type": "Organization", name: "Yume Beauty Spa & Nail", url: BASE },
          publisher: { "@type": "Organization", name: "Yume Beauty Spa & Nail", logo: { "@type": "ImageObject", url: `${BASE}assets/img/logo.png` } } },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: u.home, item: `${BASE}${l.dir}` },
          { "@type": "ListItem", position: 2, name: u.title, item: `${BASE}${l.dir}news/` },
          { "@type": "ListItem", position: 3, name: h1, item: self }] }
      ];
      const others = arts.filter((x) => x.slug !== a.slug).slice(0, 3);
      out.set(`${l.dir}news/${a.slug}/index.html`, head(title, desc, self, `news/${a.slug}/`, up, a.img,
        `  <script type="application/ld+json">\n${JSON.stringify(ld, null, 2)}\n  </script>\n`) + tools(up, `news/${a.slug}/`) + `
  <main class="n-sheet">
    <nav class="n-crumbs" aria-label="breadcrumb"><a href="${up}${l.dir}">${esc(u.home)}</a><span>›</span><a href="../">${esc(u.title)}</a></nav>
    <article class="n-article">
      <header>
        <p class="n-meta"><span class="n-cat">${esc(L(data.cats[a.cat]))}</span><time datetime="${a.date}">${fmtDate(a.date, lang)}</time></p>
        <h1>${esc(h1)}</h1>
        <p class="n-lead">${esc(desc)}</p>
      </header>
      <figure class="n-hero"><img src="${up}assets/img/menu/${a.img}-720.webp" width="720" height="900" decoding="async" alt="">${a.real ? "" : `<figcaption>${esc(a.artist ? u.artist : u.photo)}</figcaption>`}</figure>
      <div class="n-body">
        ${L(a.body).map((b) => block(b, up)).join("\n        ")}
      </div>
    </article>
${cta(up)}
    <section class="n-more" aria-labelledby="more-h">
      <h2 id="more-h">${esc(u.more)}</h2>
      <ul class="n-list">
        ${others.map((x) => card(x, `../${x.slug}/`, up)).join("\n        ")}
      </ul>
      <p class="n-all"><a href="../">${esc(u.all)} →</a></p>
    </section>
  </main>
<script src="${up}assets/js/stats.js" defer></script>
</body>
</html>
`);
    }
  }
  return { pages: out, slugs: arts.map((a) => a.slug) };
}
