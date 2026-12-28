// Yume Spa – hai trang giải thích cho khách mới (giám đốc 23/12/2026: "1 lần là xong mà, cần gì làm nhiều lần?"):
//   guide/face/ và guide/hair/, mỗi ngôn ngữ một trang riêng (vi/guide/…, en/guide/…).
// Chữ: src/guide/face.mjs, src/guide/hair.mjs (cùng nội dung hai cuốn in A4). Hình vẽ: src/guide/draw.mjs. Ảnh: assets/img/guide/.
// Tên món, số phút trong bảng so sánh được đối chiếu với menu-data.js khi dựng (lệch là báo lỗi). Không ghi giá: bấm sang menu/.
// Gọi từ tools/build.mjs; không sửa tay các tệp dựng ra.
import fs from "node:fs";
import path from "node:path";
import { N as FACE } from "../src/guide/face.mjs";
import { N as HAIR } from "../src/guide/hair.mjs";
import * as D from "../src/guide/draw.mjs";

const IX = { ja: 0, en: 1, vi: 2 };
const LANG_NAME = { ja: "日本語", vi: "Tiếng Việt", en: "English" };
const UI = {
  ja: { home: "トップページ", back: "メニューに戻る", toc: "このページの内容", cta: "ご予約・ご相談", web: "WEB予約", line: "LINEでご相談", menu: "メニュー・料金を見る", min: "分", visit: "回目", own: "店内", cap: "イメージ",
        hours: "竹ノ塚駅東口 徒歩1分｜毎日10:00〜22:00（最終受付20:30）", scroll: "横にスクロールできます" },
  en: { home: "Home", back: "Back to menu", toc: "On this page", cta: "Booking & questions", web: "Book online", line: "Message us on LINE", menu: "See menu & prices", min: "min", visit: "Visit", own: "Our salon", cap: "Image",
        hours: "1 min from Takenotsuka Station East Exit · Daily 10:00–22:00 (last entry 20:30)", scroll: "Swipe sideways to see more" },
  vi: { home: "Trang chủ", back: "Về bảng giá", toc: "Trong trang này", cta: "Đặt lịch · Hỏi đáp", web: "Đặt lịch online", line: "Nhắn LINE", menu: "Xem bảng giá", min: "phút", visit: "Lần", own: "Tại tiệm", cap: "Minh họa",
        hours: "Ga Takenotsuka cửa Đông, đi bộ 1 phút · Mỗi ngày 10:00–22:00 (khách cuối 20:30)", scroll: "Vuốt ngang để xem hết bảng" },
};
// Chữ chỉ dùng trên web (bản in gộp Anh–Việt trong một câu)
const FACE_WEB = {
  slug: "face", N: FACE, group: "g-facial", hero: "q_bia", heroPos: "50% 100%",
  title: ["フェイシャルは1回で変わる？ はじめてのガイド", "Is one facial enough? A first-timer’s guide", "Làm mặt 1 lần là đẹp rồi mà? Giải thích cho người mới"],
  desc: ["1回のフェイシャルで何が変わり、何が続かないのか。肌の入れかわり、当日の流れ、1回目から5回目までの見どころ、17コースのちがい、家でのお手入れをまとめました。",
         "What one facial does, what doesn’t last, and why. Skin renewal, your first day, visits 1 to 5, how the 17 courses differ, and care at home.",
         "Làm mặt 1 lần được gì, cái gì không giữ lâu và vì sao. Da thay mới, ngày đầu tiên, lần 1 đến lần 5, 17 gói khác nhau ở đâu và cách chăm ở nhà."],
  big: ["<s>角層が入れかわるまで</s>約20<small>日</small>", "<s>Outer layer renews in</s>20<small>days</small>", "<s>Lớp sừng thay mới sau</s>20<small>ngày</small>"],
  wd: ["1日で乾燥", "Dry in 1 day", "Khô sau 1 ngày"], wo: ["6〜10日で、もとの状態に", "Dryness back to normal in 6–10 days", "Hết khô sau 6–10 ngày"],
  stats: ["51", "48"], after: "q_phong", timeMax: 150,
  toc: ["#look", "#why", "#first", "#visits", "#courses"],
  other: ["ムダ毛ケアのガイド：1回で終わるんじゃないの？", "Hair care guide: isn’t one visit enough?", "Về triệt lông: 1 lần là xong, phải không?"],
  // đúng thứ tự các dòng p10.r
  codes: ["B1-1", "B1-2", "B1-3", "B1-6", "B1-4", "B2-3", "B2-4", "B2-9", "B2-10", "B1-7", "B2-5", "B2-7", "B2-2", "B4-1", "B4-2", "B4-3", "B2-8"],
};
const HAIR_WEB = {
  slug: "hair", N: HAIR, group: "g-hair", hero: "bia", heroPos: "50% 74%",
  title: ["脱毛は1回で終わる？ はじめてのムダ毛ケアガイド", "Is one hair removal visit enough? A first-timer’s guide", "Triệt lông 1 lần là xong? Giải thích cho người mới"],
  desc: ["なぜ1回では足りないのか。毛の3つの時期、光のしくみ、当日の流れ、1回目から6回目までの見どころ、部位ごとのちがい、剃り方をまとめました。",
         "Why one visit is not enough: how hair rests and grows, how the light works, your first day, visits 1 to 6, each body area, and how to shave.",
         "Vì sao 1 lần chưa đủ: lông có lúc mọc, lúc nghỉ, ánh sáng làm việc thế nào, ngày đầu tiên, lần 1 đến lần 6, từng vùng và cách cạo."],
  big: ["<s>いま伸びている毛は</s><small>4〜5本に</small>1本", "<s>Hairs growing now</s><small>1 in</small>4–5", "<s>Đang mọc lúc này</s>1<small>trong 4–5 sợi</small>"],
  tag: ["出勤中", "ON SHIFT", "ĐANG LÀM"],
  wd: ["1週間", "1 week", "1 tuần"], wo: ["まだお休み", "still off", "vẫn nghỉ"],
  stats: ["74", "40"], after: "q_sofa", timeMax: 90,
  toc: ["#look", "#why", "#first", "#visits", "#areas"],
  other: ["フェイシャルのガイド：1回で変わるんじゃないの？", "Facial guide: isn’t one visit enough?", "Về làm mặt: 1 lần là đẹp rồi mà?"],
};

export function guidePages(ROOT, { Y, M, esc, escAttr, BASE, LANGS }) {
  const out = new Map();
  const LINE = Y.links && Y.links.line && !/XXXX/.test(Y.links.line) ? Y.links.line : "";
  const byCode = (code) => { const [no, k] = code.split("-"), c = M.cats.find((x) => x.no === no), it = c && c.items[k - 1]; if (!it || it.hidden) throw new Error("guide: không có mã " + code); return it; };
  // Bảng so sánh da mặt phải khớp menu: đủ món, đúng phút
  FACE.p10.r.forEach((r, i) => { const it = byCode(FACE_WEB.codes[i]); if (it.min !== r[2]) throw new Error(`guide/face: ${FACE_WEB.codes[i]} ghi ${r[2]} phút, menu là ${it.min}`); });

  for (const G of [FACE_WEB, HAIR_WEB]) for (const l of LANGS) {
    const lang = l.code, i = IX[lang], u = UI[lang], N = G.N, face = G.slug === "face";
    const { bia, p2, p3, p4, p5, p6, p7, p8, p10, p11, p12 } = N;
    const up = "../../" + (l.dir ? "../" : "");
    // chữ trong src/guide là HTML tự viết (có <br>, <em>); tiếng Anh, Việt không cần ngắt dòng cứng như bản in
    const t = (a) => { const s = a[i] || a[0]; return lang === "ja" ? s : s.replace(/<br>/g, " "); };
    const plain = (s) => s.replace(/<br>/g, "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");
    const ph = (k, pos, label = true, cls = "", eager = false) => {
      const src = `assets/img/guide/${G.slug}-${k}.webp`; if (!fs.existsSync(path.join(ROOT, src))) throw new Error("guide: thiếu ảnh " + src);
      return `<figure class="g-ph${cls ? " " + cls : ""}"><img src="${up}${src}" alt=""${pos ? ` style="object-position:${pos}"` : ""}${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">${label ? `<figcaption>${esc(k.startsWith("q_") ? u.own : u.cap)}</figcaption>` : ""}</figure>`;
    };
    const mins = (m) => `<b class="g-min">${esc(m)}<small>${esc(u.min)}</small></b>`;
    const list = (a) => a.map((x) => `<li>${t(x)}</li>`).join("");
    const band = (h, id) => `<h2 class="g-band" id="${id}">${t(h)}</h2>`;
    const note = (n) => `<p class="g-note">${t(n)}</p>`;
    const S = [];

    // 1. Khách thấy mình trong đó
    S.push(`<section>${band(p2.h, "look")}
      <ul class="g-cards">${p2.c.map(([k, pos, h, p]) => `<li>${ph(k, pos)}<h3>${t(h)}</h3><p>${t(p)}</p></li>`).join("")}</ul>
      <div class="g-stats"><p><b>${G.stats[0]}<small>%</small></b><span>${t(p2.s1)}</span></p><p><b>${G.stats[1]}<small>%</small></b><span>${t(p2.s2)}</span></p></div>
      ${note(p2.n)}</section>`);

    // 2. So với cách làm ở nhà
    S.push(`<section>${band(p3.h, "home-care")}
      <ul class="g-cmp">${p3.r.map(([k, id, name, ...c]) => `<li${id === "l" ? ' class="is-hot"' : ""}>${ph(k, "50% 55%", false)}<div><h3>${t(name).replace(/<br>/g, "")}</h3><dl>${c.map((x, j) => `<div><dt>${t(p3.th[j + 1])}</dt><dd>${t(x)}</dd></div>`).join("")}</dl></div></li>`).join("")}</ul>
      <p class="g-key">${t(p3.k)}</p>
      <div class="g-first"><h3>${t(p3.f)}</h3><dl>${p3.q.map(([q, a]) => `<div><dt>${t(q)}</dt><dd>${t(a)}</dd></div>`).join("")}</dl></div></section>`);

    // 3. Vì sao 1 lần chưa đủ (nền đen)
    const minis = face ? ["a", "b", "c"].map((k) => D.fMiniSvg(k)) : [[1, 5], [3, 7], [0, 4, 7]].map((on) => D.hStrip(9, on));
    S.push(`<section class="g-dark"><h2 id="why">${t(p4.h)}</h2>
      ${face ? `<div class="g-layers">${D.fLayers()}<ol>${p4.lb.map((x) => `<li>${t(x)}</li>`).join("")}</ol></div>` : `<div class="g-strip">${D.hStrip(9, [1, 6], G.tag[i], lang === "ja" ? 64 : 88)}</div>`}
      <div class="g-big"><p class="g-num">${G.big[i]}</p><div><h3>${t(p4.h2)}</h3><p>${t(p4.p)}</p></div></div>
      <h3 class="g-ln">${t(p4.l)}</h3>
      <ul class="g-minis">${minis.map((svg, j) => `<li>${svg}<b>${t(p4.v[j])}</b>${p4.vp ? `<p>${t(p4.vp[j])}</p>` : ""}</li>`).join("")}</ul>
      <div class="g-week"><h3>${t(p4.wq)}</h3><p class="g-wb${face ? "" : " is-hair"}"><span>${G.wd[i]}</span><span>${G.wo[i]}</span></p><p>${t(p4.wa)}</p></div>
      <p class="g-key">${t(p4.w)}</p>${note(p4.n)}</section>`);

    // 4. Da / lông khác nhau thế nào, mỗi bước làm gì
    const stage = face ? D.fStage : D.hStage, light = face ? D.fLight : D.hLight, fol = face ? D.fFol : D.hFol;
    const bars = face
      ? p5.b.map(([nm, d, tx, c]) => `<div class="g-bar"><b>${t(nm)}</b><span class="${c}" style="width:${(d / 48 * 100).toFixed(1)}%">${t(tx)}</span></div>`).join("")
      : [84, 106].map((all, j) => `<div class="g-bar"><b>${t(p5.b[j])}</b><div style="width:${(all / 106 * 100).toFixed(1)}%"><span class="on" style="width:${(22 / all * 100).toFixed(1)}%">${plain(t(p5.on).replace("<u>", " "))}</span><span class="off">${t(p5.off[j])}</span></div></div>`).join("") + `<p>${t(p5.bp)}</p>`;
    S.push(`<section>${band(p5.h, "how")}
      <ul class="g-stage">${p5.s.map(([k, h, tag, p]) => `<li${k === "a" ? ' class="is-hot"' : ""}>${fol(stage[k])}<div><h3>${t(h).replace(/<br>/g, "")}</h3><b class="g-tag">${t(tag)}</b><p>${t(p)}</p></div></li>`).join("")}</ul>
      <h3 class="g-ln">${t(p5.bh)}</h3><div class="g-bars${face ? "" : " is-hair"}">${bars}</div>
      <h3 class="g-ln">${t(p5.lh)}</h3>
      <ol class="g-four">${p5.f.map((x, j) => `<li>${fol(light[j])}<p>${t(x)}</p></li>`).join("")}</ol>
      <div class="g-two">${p5.w.map(([q, a]) => `<div><h3>${t(q)}</h3><p>${t(a)}</p></div>`).join("")}</div>${note(p5.n)}</section>`);

    // 5. Ngày đầu tiên
    S.push(`<section>${band(p6.h, "first")}
      <div class="g-day"><ol class="g-steps">${p6.s.map(([h, p]) => `<li><h3>${t(h)}</h3><p>${t(p)}</p></li>`).join("")}</ol>
      <aside>${ph(G.after, "50% 55%")}
        <div class="g-time"><h3>${t(p6.th)}</h3><ul>${p6.tt.map(([n, m]) => `<li><span>${t(n)}</span>${mins(m)}<i style="width:${(m / G.timeMax * 100).toFixed(1)}%"></i></li>`).join("")}</ul><p>${t(p6.tn)}</p></div>
        <div class="g-box"><h3>${t(p6.ch)}</h3><p>${t(p6.cp)}</p></div></aside></div></section>`);

    // 6. Sau lần 1
    S.push(`<section>${band(p7.h, "after")}
      <p class="g-lead">${t(p7.x)}</p>
      <ul class="g-after">${p7.s.map(([k, pos, h, a, b]) => `<li>${ph(k, pos)}<div><h3>${t(h)}</h3><dl><div><dt>${t(p7.a)}</dt><dd>${t(a)}</dd></div><div class="do"><dt>${t(p7.b)}</dt><dd>${t(b)}</dd></div></dl></div></li>`).join("")}</ul>
      <p class="g-warn">${t(p7.w)}</p>${note(p7.n)}</section>`);

    // 7. Từng lần
    const ONS = [[1, 5], [3, 7], [0, 4], [2, 6], [1, 5, 7], [0, 3]];
    const visits = p8.v.map((v, j) => { const [h, a, b, c] = face ? v.slice(2) : v;
      return `<li><p class="g-vn">${lang === "ja" ? `<b>${j + 1}</b>${u.visit}` : `${u.visit}<b>${j + 1}</b>`}</p><div class="g-vh"><h3>${t(h)}</h3>${face ? ph(v[0], v[1], false) : D.hStrip(9, ONS[j])}</div><dl>${[a, b, c].map((x, k) => `<div><dt>${t(p8.k[k])}</dt><dd>${t(x)}</dd></div>`).join("")}</dl></li>`; }).join("");
    const vTitle = face ? ["1回目から、5回目まで。", "Visit 1 to visit 5.", "Từ lần 1 đến lần 5."] : ["1回目から、6回目まで。", "Visit 1 to visit 6.", "Từ lần 1 đến lần 6."];
    S.push(`<section>${band(vTitle, "visits")}
      <ol class="g-visits">${visits}</ol>
      <p class="g-key">${t(p8.sh)}</p>
      <h3 class="g-ln">${t(p8.ch)}</h3><ul class="g-choice">${p8.c.map(([h, p]) => `<li><b>${t(h)}</b>${t(p)}</li>`).join("")}</ul>
      ${p8.ss ? `<h3 class="g-ln">${t(p8.se)}</h3><ul class="g-season">${p8.ss.map(([h, p]) => `<li><h4>${t(h)}</h4><p>${t(p)}</p></li>`).join("")}</ul>` : ""}
      <div class="g-honest"><h3>${t(p8.hh)}</h3><p>${t(p8.hp)}</p></div>${note(p8.n)}</section>`);

    // 8. Bảng khác nhau giữa các gói (da) / từng vùng (lông)
    if (face) {
      const dot = '<i class="g-dot"></i>', yes = { ja: "あり", en: "Yes", vi: "Có" }[lang];
      const cell = (html, label) => html ? `<td>${html}</td>` : `<td><span class="g-no" aria-label="${{ ja: "なし", en: "No", vi: "Không" }[lang]}">–</span></td>`;
      const mark = (x) => `${dot}<span class="g-sr">${yes}</span>`;
      const one = (a) => a[i] || a[1] || a[0];
      const rows = p10.g.map((g, gi) => `<tr class="g-gr"><th colspan="8" scope="colgroup"><span>${t(g)}</span></th></tr>` + p10.r.map((r, k) => [r, G.codes[k]]).filter(([r]) => r[0] === gi).map(([r, code]) => {
        const [, nm, m, cl, st, po, ex, hd, mk] = r;
        return `<tr><th scope="row"><a href="${up}${l.dir}menu/#${code}">${one(nm)}</a></th><td>${mins(m)}</td><td>${lang === "vi" ? (cl > 1 ? "2 bước" : "1 bước") : one(cl > 1 ? p10.w2 : p10.w1)}</td>` +
          cell(st === "a" ? `<em>${lang === "vi" ? "Tinh dầu" : one(p10.ar)}</em>` : st ? mark() : "") + cell(po > 1 ? `<em>${lang === "vi" ? "Lâu hơn" : one(p10.lo)}</em>` : po ? mark() : "") + cell(ex ? mark() : "") + cell(hd ? one(hd) : "") + `<td>${one(mk)}</td></tr>`;
      }).join("")).join("");
      S.push(`<section>${band(p10.h, "courses")}
      <p class="g-scroll">${u.scroll}</p>
      <div class="g-table" tabindex="0" role="region" aria-labelledby="courses"><table><thead><tr>${p10.th.map((x) => `<th scope="col">${t(x)}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>
      <h3 class="g-ln">${t(p10.fh)}</h3>
      <ul class="g-pick">${p10.f.map(([a, b]) => `<li><b>${t(a)}</b><span>${lang === "ja" ? b[0] : b[1]}</span></li>`).join("")}</ul>
      <p class="g-go"><a class="g-btn" href="${up}${l.dir}menu/#${G.group}">${esc(u.menu)}</a></p>${note(p10.n)}</section>`);
    } else {
      S.push(`<section>${band(p10.h, "areas")}
      <ul class="g-areas">${p10.a.map(([k, pos, h, m, p]) => `<li>${ph(k, pos)}<div><h3>${t(h)}${mins(m)}</h3><p>${t(p)}</p></div></li>`).join("")}</ul>
      <div class="g-box"><h3>${t(p10.kh)}</h3><p>${t(p10.k)}</p></div>
      <p class="g-go"><a class="g-btn" href="${up}${l.dir}menu/#${G.group}">${esc(u.menu)}</a></p>${note(p10.n)}</section>`);
    }

    // 9. Ở nhà
    S.push(`<section>${band(p11.h, "at-home")}
      <ul class="g-cards g-do">${p11.c.map(([k, pos, h, y, n]) => `<li>${ph(k, pos)}<h3>${t(h)}</h3><ul class="y">${list(y)}</ul><ul class="x">${list(n)}</ul></li>`).join("")}</ul>
      <div class="g-wash">${ph(face ? "bot" : "cao", "50% 45%")}<div><h3>${t(p11.sh)}</h3><p>${t(p11.sn)}</p><ol>${list(p11.s)}</ol></div></div>
      <div class="g-two g-tell"><div><h3>${t(p11.a)}</h3><ul>${list(p11.al)}</ul></div><div class="is-stop"><h3>${t(p11.b)}</h3><ul>${list(p11.bl)}</ul><p>${t(p11.bn)}</p></div></div>${note(p11.n)}</section>`);

    // 10. Dịp quan trọng + câu hay hỏi
    S.push(`<section>${band(p12.h, "days")}
      <p class="g-lead">${t(p12.hs)}</p>
      <ul class="g-mosaic">${p12.f.map(([k, pos, h]) => `<li>${ph(k, pos)}<b>${t(h)}</b></li>`).join("")}</ul>
      <h3 class="g-ln" id="faq">${t(p12.qh)}</h3>
      <div class="g-faq">${p12.q.map(([q, a]) => `<details><summary>${t(q)}</summary><p>${t(a)}</p></details>`).join("")}</div></section>`);

    const other = G.slug === "face" ? "hair" : "face";
    const alt = `guide/${G.slug}/`, self = `${BASE}${l.dir}${alt}`;
    const h1 = plain(t(bia.q)).replace(/[「」“”]/g, ""), title = `${G.title[i]}｜${["竹ノ塚 Yume Beauty Spa & Nail", "Yume Beauty Spa & Nail, Takenotsuka", "Yume Beauty Spa & Nail, Takenotsuka"][i]}`, desc = G.desc[i];
    const og = `${BASE}assets/img/guide/og-${G.slug}.jpg`;
    const ld = [
      { "@context": "https://schema.org", "@type": "Article", headline: h1, description: desc, inLanguage: lang, image: og, datePublished: "2026-12-23", dateModified: "2026-12-23", mainEntityOfPage: self,
        author: { "@type": "Organization", name: "Yume Beauty Spa & Nail", url: BASE }, publisher: { "@type": "Organization", name: "Yume Beauty Spa & Nail", logo: { "@type": "ImageObject", url: `${BASE}assets/img/logo.png` } } },
      { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: lang, mainEntity: p12.q.map(([q, a]) => ({ "@type": "Question", name: plain(t(q)), acceptedAnswer: { "@type": "Answer", text: plain(t(a)) } })) },
    ];
    out.set(`${l.dir}${alt}index.html`, `<!doctype html>
<!-- Tệp này do tools/build.mjs (tools/guide-page.mjs) tạo ra. Đừng sửa tay: sửa src/guide/${G.slug}.mjs rồi chạy node tools/build.mjs -->
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${escAttr(desc)}">
  <meta property="og:title" content="${escAttr(G.title[i])}">
  <meta property="og:description" content="${escAttr(desc)}">
  <meta property="og:type" content="article">
  <meta property="og:image" content="${og}">
  <meta property="og:url" content="${self}">
  <script>if(location.protocol==="http:"&&/(^|\\.)yumebeautyspa\\.com$/.test(location.hostname))location.replace("https:"+location.href.slice(5));</script>
  <link rel="canonical" href="${self}">
${LANGS.map((a) => `  <link rel="alternate" hreflang="${a.hreflang}" href="${BASE}${a.dir}${alt}">`).join("\n")}
  <link rel="alternate" hreflang="x-default" href="${BASE}${alt}">
  <meta name="theme-color" content="#120f0e">
  <link rel="icon" href="${up}assets/img/icon-32.png" sizes="32x32">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=${lang === "ja" ? "Shippori+Mincho:wght@700" : "Noto+Serif:wght@600;700"}&family=Noto+Sans+JP:wght@400;500;700&family=Noto+Sans:wght@400;500;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${up}assets/css/guide.css">
  <script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
  </script>
</head>
<body class="lang-${lang} g-${G.slug}">
  <nav class="g-nav" aria-label="tools">
    <a class="g-back" href="${up}${l.dir}menu/#${G.group}">← ${esc(u.back)}</a>
    <span class="g-langs">${LANGS.map((a) => `<a href="${up}${a.dir}${alt}" lang="${a.code}"${a.code === lang ? ' aria-current="page"' : ""}>${LANG_NAME[a.code]}</a>`).join("")}</span>
    <a class="g-homelink" href="${up}${l.dir}">${esc(u.home)}</a>
  </nav>
  <main class="g-main">
    <header class="g-hero">${ph(G.hero, G.heroPos, true, "", true)}
      <a class="g-logo" href="${up}${l.dir}"><img src="${up}assets/img/icon-gold.svg" alt="" width="30" height="30"><span>Yume Beauty Spa &amp; Nail</span></a>
      <h1>${t(bia.q)}</h1>
      <p class="g-ans">${t(bia.a)}</p>
    </header>
    <nav class="g-toc" aria-label="${escAttr(u.toc)}"><ol>${bia.l.map((x, j) => `<li><a href="${G.toc[j]}">${t(x.slice(1))}</a></li>`).join("")}</ol></nav>
    ${S.join("\n    ")}
    <aside class="g-cta"><h2>${t(p12.c)}</h2><p>${esc(u.hours)}</p>
      <p class="g-btns"><a class="g-btn" href="${up}${l.dir}#booking">${esc(u.web)}</a>${LINE ? `<a class="g-btn is-line" href="${escAttr(LINE)}" target="_blank" rel="noopener">${esc(u.line)}</a>` : ""}<a class="g-btn is-ghost" href="${up}${l.dir}menu/#${G.group}">${esc(u.menu)}</a></p>
      <p class="g-other"><a href="../${other}/">${esc(G.other[i])}</a></p></aside>
    ${note(p12.n).replace('class="g-note"', 'class="g-note g-end"')}
  </main>
<script src="${up}assets/js/stats.js" defer></script>
</body>
</html>
`);
  }
  return { pages: out, slugs: ["face", "hair"] };
}
