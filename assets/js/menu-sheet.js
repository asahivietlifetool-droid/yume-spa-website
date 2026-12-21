/* Yume – bảng menu trượt ngay trên trang chủ (1/12/2026, thay cho việc nhảy sang trang menu kiểu bản in A4).
   Bấm mọi liên kết tới menu/ (nút メニューはこちら của cô gái, dải khuyến mãi, huy hiệu ¥4,500, 初回限定価格はこちら…)
   → mở bảng ngay tại chỗ:
   - Thanh chọn nhóm cố định (初回クーポン / ネイル / フェイシャル / ムダ毛ケア / セット, từ 2/12/2026), tự sáng theo nhóm đang xem;
     trong mỗi nhóm có nút nhỏ tới từng mục (ハンド, 定額, 光, キッズ…).
   - Ảnh mẫu từng nhóm vuốt ngang (ảnh minh họa, ghi イメージ).
   - Hai nút nhỏ ご予算 / お時間: bấm mới mở bảng 2 cột mốc tiền, mốc thời gian (menu-data.js mocs), chọn được cả hai cùng lúc.
   - Nút WEB予約 + LINE luôn ở đáy bảng.
   - Bản in / PDF vẫn còn (liên kết nhỏ cuối bảng). Ctrl/Cmd + bấm vẫn mở trang menu/ như cũ.
   Điện thoại: bảng trượt từ dưới lên (nút Quay lại của máy cũng đóng bảng). Máy tính: bảng bên phải.
   Dữ liệu: assets/js/menu-data.js (nguồn giá duy nhất) – không nhập giá ở đây.
   21/12/2026 (giám đốc: "ấn vào menu nó hiện màn bé lắm"): máy tính mở bảng lớn giữa màn hình, chữ/ảnh to hơn, mục xếp 2 cột;
   theo c.view (thứ tự hiển thị theo bậc 40/60/90/120 phút, mã món giữ nguyên), nhãn NEW, tên tiếng Anh nhỏ (en2). */
(function () {
  var M = window.YUME_MENU, Y = window.YUME;
  if (!M) return;
  var BASE = document.documentElement.getAttribute("data-base") || "";
  var lang = document.documentElement.lang || "ja";
  var U = M.ui[lang] || M.ui.ja;
  var L = function (o) { return (o && (o[lang] != null ? o[lang] : o.ja)) || ""; };
  var S = ({
    ja: { title: "メニュー・料金", close: "閉じる", coupon: "初回クーポン", upTo: "{v}まで", any: "指定なし", found: "{n}件", see: "{n}件を見る", book: "WEB予約", line: "LINEでご相談",
          pdf: "印刷用メニュー（PDF）", page: "メニュー・料金ページ", none: "条件に合うメニューはありません", short: { hand: "ハンド", fixed: "定額", custom: "持ち込み", tips: "長さ出し", foot: "フット", care: "ケア", addon: "オプション", off: "付替オフ", offonly: "オフのみ", facial: "フェイシャル", special: "スペシャル", light: "光（部位別）", kids: "キッズ", wax: "WAX", course: "コース・1年", sets: "セット" } },
    vi: { title: "Bảng giá", close: "Đóng", coupon: "Ưu đãi lần đầu", upTo: "Đến {v}", any: "Bỏ chọn", found: "Có {n} dịch vụ", see: "Xem {n} dịch vụ", book: "Đặt lịch", line: "Nhắn LINE",
          pdf: "Bảng giá để in (PDF)", page: "Trang bảng giá đầy đủ", none: "Không có dịch vụ hợp điều kiện", short: { hand: "Nail tay", fixed: "Mẫu cố định", custom: "Mẫu riêng", tips: "Nối móng", foot: "Nail chân", care: "Chăm sóc", addon: "Tùy chọn", off: "Tháo khi làm mới", offonly: "Chỉ tháo", facial: "Da mặt", special: "Chuyên sâu", light: "Ánh sáng", kids: "Trẻ em", wax: "Wax", course: "Gói", sets: "Combo" } },
    en: { title: "Menu & prices", close: "Close", coupon: "First visit", upTo: "Up to {v}", any: "Clear", found: "{n} services", see: "Show {n} services", book: "Book online", line: "LINE",
          pdf: "Printable menu (PDF)", page: "Full menu page", none: "No services match", short: { hand: "Hand", fixed: "Set designs", custom: "Custom", tips: "Extensions", foot: "Foot", care: "Care", addon: "Add-ons", off: "Removal", offonly: "Removal only", facial: "Facial", special: "Special", light: "Light-based", kids: "Kids", wax: "Waxing", course: "Courses", sets: "Sets" } }
  })[lang] || null;
  if (!S) return;

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var yen = function (n) { return "¥" + Number(n).toLocaleString("en-US"); };
  var priceHtml = function (it) {
    if (it.soon) return '<span class="ms-soft">' + esc(U.soon) + "</span>";
    if (it.free) return '<span class="ms-free">' + esc(U.free) + "</span>";
    if (it.ask) return '<span class="ms-soft">' + esc(U.ask) + "</span>";
    return yen(it.price) + (it.from ? "<small>〜</small>" : "");
  };
  var LINE = Y && Y.links && Y.links.line && !/XXXX/.test(Y.links.line) ? Y.links.line : "";
  var pdf = BASE + "assets/menu/yume-spa-menu-" + lang + ".pdf";
  var MENU = BASE + (lang === "ja" ? "" : lang + "/") + "menu/";

  // mức chênh thật so với gói it.up: "＋¥3,850・＋30分" (giống upText trong tools/menu-page.mjs)
  function upText(it) {
    var p = it.up.split("-"), b = M.cats.filter(function (c) { return c.no === p[0]; })[0].items[p[1] - 1], y = yen(it.price - b.price), m = (it.min || 0) - (b.min || 0);
    return lang === "ja" ? "＋" + y + (m ? "・＋" + m + "分" : "") : y + (m ? (lang === "vi" ? " và " + m + " phút" : " and " + m + " min") : "");
  }
  // hai cột mốc tiền / mốc thời gian
  var upTo = function (k, v) { return S.upTo.replace("{v}", k === "yen" ? yen(v) : v + U.min); };
  function mocCol(k) {
    return '<div role="group" aria-label="' + esc(L(M.mocs[k].t)) + '"><p>' + esc(L(M.mocs[k].t)) + "</p>" + M.mocs[k].items.map(function (x) {
      return '<button type="button" class="ms-m" data-k="' + k + '" data-v="' + x.v + '" aria-pressed="false"><b>' + esc(upTo(k, x.v)) + "</b><small>" + esc(L(x.k)) + "</small></button>";
    }).join("") + "</div>";
  }

  // sub: tiêu đề nhóm nhỏ (人気セット, 顔…); c.courses: giá gói (6回/12回/5回) ghi nhỏ dưới giá kèm "1回あたり"
  function row(it, code, c) {
    var min = it.min || +((it.d && /約(\d+)分/.exec(it.d.ja || "")) || [])[1] || "";
    var cc = (c && c.courses) || [];
    var courses = cc.map(function (x) { var v = it[x[0]]; return v ? '<small class="ms-six"><span>' + esc(U[x[0]] || "") + "</span> <b>" + yen(v) + (it.from ? "〜" : "") + "</b> <i>" + esc(U.per || "") + " " + yen(Math.round(v / x[2])) + "</i></small>" : ""; }).join("");
    return (it.sub ? '<li class="ms-subh' + (it.simg ? ' has-img' : '') + '">' + (it.simg ? '<img loading="lazy" decoding="async" width="360" height="450" alt="" src="' + BASE + 'assets/img/menu/' + it.simg + '-360.webp">' : '') + '<span>' + esc(L(it.sub)) + '</span></li>' : '') + '<li class="ms-item' + (cc.length ? " has-c" : "") + '" data-yen="' + (it.price != null ? it.price : it.free ? 0 : "") + '" data-min="' + min + '">' +
      '<span class="ms-n">' + (code ? '<b class="ms-no">' + esc(code) + '</b>' : '') + (it.star ? '<em class="ms-star">' + esc(U.star) + "</em>" : "") + esc(L(it.n)) +
      (it.isnew ? '<em class="ms-new">NEW</em>' : "") +
      (it.en2 && lang !== "en" ? '<small class="ms-en2">' + esc(it.en2) + "</small>" : "") +
      (it.tag ? '<small class="ms-tagline">' + esc(L(it.tag)) + "</small>" : "") +
      (it.pain ? '<small class="ms-pain">' + esc(L(it.pain)) + "</small>" : "") +
            (it.d && (!it.pain || it.steps) ? '<small>' + esc(L(it.d)) + "</small>" : "") +
      (it.diff ? '<small class="ms-diff">' + esc(L(it.diff)).replace("{up}", function () { return "<b>" + upText(it) + "</b>"; }) + "</small>" : "") +
      (it.steps ? '<small class="ms-why">' + esc(L(it.why)) + '</small><small><a href="' + MENU + '#program" data-ms-skip>' + esc(S.page) + "</a></small>" : "") + "</span>" +
      (it.min ? '<span class="ms-t">' + it.min + esc(U.min) + "</span>" : '<span class="ms-t"></span>') +
      '<span class="ms-p">' + priceHtml(it) + courses + "</span></li>";
  }
  function photos(c) {
    if (!c.photos || !c.photos.length) return "";
    return '<div class="ms-photos">' + c.photos.map(function (p) {
      return '<figure><img loading="lazy" decoding="async" width="360" height="450" alt="' + esc(L(p[1])) + '" src="' + BASE + "assets/img/menu/" + p[0] + '-360.webp"><figcaption>' + esc(L(p[1])) + "</figcaption></figure>";
    }).join("") + "</div>";
  }

  // 2/12/2026 khuya (giám đốc: "menu vào chủ yếu chỉ hiển thị móng"): mở bảng là thấy 3 nhóm ngang nhau trước,
  // rồi tới từng nhóm (A → B → C), ưu đãi lần đầu và combo ở sau.
  var byId = {};
  M.cats.forEach(function (c) { byId[c.id] = c; });
  var groups = M.groups || [{ id: "g-all", key: "", en: "MENU", t: { ja: "メニュー", vi: "Dịch vụ", en: "Menu" }, cats: M.cats.map(function (c) { return c.id; }) }];
  var fromOf = function (g) {
    var ps = (g.from || g.cats).map(function (id) { return byId[id]; }).filter(Boolean)
      .reduce(function (a, c) { return a.concat(c.items); }, []).filter(function (it) { return it.price && !it.soon; }).map(function (it) { return it.price; });
    return ps.length ? Math.min.apply(null, ps) : 0;
  };
  var chips = [];
  var body = '<section class="ms-sec ms-over" id="ms-over"><ul class="ms-tiles">' + groups.map(function (g) {
    var from = fromOf(g);
    return '<li><button type="button" class="ms-tile grp-' + (g.key || "x").toLowerCase() + '" data-go="ms-' + g.id + '"><b>' + esc(g.key || "") + '</b><span class="ms-tt">' + esc(L(g.t)) + "</span>" +
      (from ? '<span class="ms-tf">' + yen(from) + "〜</span>" : "") + '<small>' + esc(L(g.d)) + "</small></button></li>";
  }).join("") + "</ul></section>";
  // 18/12/2026: mục 期間限定 ネイルモデル (menu-data.js, cat "model", không thuộc nhóm A/B/C) ở đầu bảng – chỉ khi còn hạn
  // (class "model-off" trên <html> do script đầu trang đặt khi quá menu-data.js period[1]).
  var MC = M.cats.filter(function (c) { return c.campaign && c.id === "model"; })[0];
  if (MC && !document.documentElement.classList.contains("model-off")) {
    chips.push('<button type="button" class="ms-chip ms-chip-model" data-go="ms-model">' + esc(L(MC.t)) + "</button>");
    body += '<section class="ms-sec ms-model" id="ms-model"><h3>' + esc(L(MC.title)) + "</h3>" +
      '<p class="ms-promo">' + esc(L(MC.periodText)) + '</p><ul class="ms-list">' +
      MC.items.map(function (it, i) {
        return '<li class="ms-item has-c" data-yen="' + it.price + '" data-min=""><span class="ms-n"><b class="ms-no">' + esc(MC.no + "-" + (i + 1)) + "</b>" +
          (it.star ? '<em class="ms-star">' + esc(U.rec || U.star) + "</em>" : "") + esc(L(it.s || it.n)) + (it.sd ? "<small>" + esc(L(it.sd)) + "</small>" : "") + "</span>" +
          '<span class="ms-t">' + esc(L(it.dur)) + '</span><span class="ms-p">' + priceHtml(it) + "</span></li>";
      }).join("") + '</ul><p class="ms-note">' + esc([L(MC.scope), L(MC.tipNote)].concat(MC.cond.map(L), [L(MC.book)]).join(" ")) + "</p></section>";
  }
  groups.forEach(function (g) {
    var list = g.cats.map(function (id) { return byId[id]; }).filter(Boolean);
    chips.push('<button type="button" class="ms-chip" data-go="ms-' + g.id + '">' + (g.key ? g.key + ' ' : '') + esc(L(g.t)) + "</button>");
    var sub = list.length > 1 ? '<nav class="ms-sub">' + list.map(function (c) {
      return '<button type="button" class="ms-subchip" data-go="ms-' + c.id + '">' + esc((c.no ? c.no + ' ' : '') + (S.short[c.id] || L(c.t))) + "</button>";
    }).join("") + "</nav>" : "";
    body += '<section class="ms-sec ms-grp" id="ms-' + g.id + '"><h3 class="ms-bar">' + (g.key ? "<b>" + esc(g.key) + "</b>" : "") + "<span>" + esc(L(g.t)) + "</span></h3>" +
      (g.promo ? '<p class="ms-promo">' + esc(L(g.promo)) + "</p>" : "") + sub +
      list.map(function (c) {
        return '<div class="ms-cat" id="ms-' + c.id + '">' + (list.length > 1 ? "<h4>" + (c.no ? "<b>" + esc(c.no) + "</b>" : "") + "<span>" + esc(L(c.t)) + "</span></h4>" : "") + photos(c) +
          '<ul class="ms-list">' + (c.view || c.items.map(function (_, k) { return k; })).filter(function (i) { return !c.items[i].hidden; }).map(function (i) { return row(c.items[i], c.no ? c.no + '-' + (i + 1) : '', c); }).join("") + "</ul>" + (c.note ? '<p class="ms-note">' + esc(L(c.note)).replace(/\n/g, "<br>") + "</p>" : "") + "</div>";
      }).join("") + "</section>";
  });
  chips.push('<button type="button" class="ms-chip ms-chip-coupon" data-go="ms-coupon">' + esc(S.coupon) + "</button>");
  body += '<section class="ms-sec ms-coupon" id="ms-coupon"><h3>' + esc(L(M.opening.t)) + '</h3><ul class="ms-cards">' +
    M.opening.items.map(function (it) { return "<li><b>" + esc(L(it.n)) + "</b><strong>" + yen(it.price) + "</strong></li>"; }).join("") +
    '</ul><p class="ms-note">' + esc(L(M.opening.cond)).replace(/\n/g, "<br>") + "</p></section>";
  // 21/12/2026: 学割 15% (học sinh đến hết cấp 3), ẩn khi bật bộ lọc như khối ưu đãi
  if (M.student) body += '<section class="ms-sec ms-student"><h3>' + esc(L(M.student.t)) + '</h3><p class="ms-note">' + esc(L(M.student.cond)).replace(/\n/g, "<br>") + "</p></section>";
  chips.push('<button type="button" class="ms-chip" data-go="ms-sets">' + esc((M.sets.no ? M.sets.no + " " : "") + S.short.sets) + "</button>");
  body += '<section class="ms-sec" id="ms-sets"><h3 class="ms-bar">' + (M.sets.no ? "<b>" + esc(M.sets.no) + "</b>" : "") + "<span>" + esc(L(M.sets.t)) + '</span></h3><ul class="ms-list">' +
    (M.sets.view || M.sets.items.map(function (_, k) { return k; })).map(function (i) { var it = M.sets.items[i]; return row(it, M.sets.no ? M.sets.no + "-" + (i + 1) : ""); }).join("") + '</ul><p class="ms-note">' + esc(L(M.sets.note)) + "</p></section>" +
    '<p class="ms-empty" hidden>' + esc(S.none) + "</p>" +
    '<p class="ms-photo-note">' + esc(U.photo) + "</p>" +
    '<p class="ms-links"><a href="' + pdf + '" target="_blank" rel="noopener">' + esc(S.pdf) + '</a> · <a href="' + MENU + '" data-ms-skip>' + esc(S.page) + "</a></p>";

  var wrap = document.createElement("div");
  wrap.className = "ms";
  wrap.hidden = true;
  wrap.innerHTML =
    '<div class="ms-back" data-ms-close></div>' +
    '<div class="ms-panel" role="dialog" aria-modal="true" aria-labelledby="ms-title" tabindex="-1">' +
      '<header class="ms-head"><span class="ms-grip" aria-hidden="true"></span><h2 id="ms-title">' + esc(S.title) + '</h2>' +
        '<button type="button" class="ms-x" data-ms-close aria-label="' + esc(S.close) + '">×</button>' +
        '<p class="ms-lead">' + esc(U.lead) + "</p>" +
        '<div class="ms-filters"><p class="ms-ask" aria-live="polite">' + esc(L(M.mocs.ask)) + "</p>" + ["yen", "min"].map(function (k) {
          return '<button type="button" class="ms-f" data-f="' + k + '" aria-expanded="false" aria-controls="ms-pop"><span>' + esc(L(M.mocs[k].t)) + "</span></button>"; }).join("") +
          '<div class="ms-pop" id="ms-pop" hidden><div class="ms-cols">' + mocCol("yen") + mocCol("min") + '</div><p class="ms-pf"><button type="button" class="ms-any">' + esc(S.any) + '</button><button type="button" class="ms-see"></button></p></div></div>' +
        '<nav class="ms-chips">' + chips.join("") + "</nav></header>" +
      '<div class="ms-body">' + body + "</div>" +
      '<footer class="ms-foot"><a class="ms-book" href="#booking" data-ms-close>' + esc(S.book) + "</a>" +
        (LINE ? '<a class="ms-line" href="' + LINE + '" target="_blank" rel="noopener">' + esc(S.line) + "</a>" : "") + "</footer>" +
    "</div>";
  document.body.appendChild(wrap);

  var pop = wrap.querySelector(".ms-pop"), sel = { yen: null, min: null };
  function popup(on) { pop.hidden = !on; wrap.querySelectorAll(".ms-f").forEach(function (b) { b.setAttribute("aria-expanded", String(on)); }); }
  var panel = wrap.querySelector(".ms-panel"), scroller = wrap.querySelector(".ms-body"), lastFocus = null, pushed = false;

  function open(target) {
    lastFocus = document.activeElement;
    wrap.hidden = false;
    document.documentElement.classList.add("ms-open");
    requestAnimationFrame(function () { wrap.classList.add("is-in"); });
    if (!pushed) { try { history.pushState({ ms: 1 }, "", "#menu-list"); pushed = true; } catch (e) {} }
    var sec = target && wrap.querySelector("#" + target);
    scroller.scrollTop = sec ? sec.offsetTop - 4 : 0;
    panel.focus({ preventScroll: true });
    spy();
  }
  function close(fromPop) {
    if (wrap.hidden) return;
    wrap.classList.remove("is-in");
    document.documentElement.classList.remove("ms-open");
    setTimeout(function () { wrap.hidden = true; }, 260);
    if (pushed && !fromPop) { pushed = false; try { history.back(); } catch (e) {} }
    pushed = false;
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  window.addEventListener("popstate", function () { if (!wrap.hidden) { pushed = false; close(true); } });
  document.addEventListener("keydown", function (e) { if (e.key !== "Escape" || wrap.hidden) return; if (!pop.hidden) { popup(false); wrap.querySelector(".ms-f").focus(); } else close(); });
  wrap.addEventListener("click", function (e) {
    var c = e.target.closest("[data-ms-close]");
    if (c) {
      e.preventDefault();
      var to = c.tagName === "A" ? c.getAttribute("href") : null;
      close();
      // đóng bảng xong (trình duyệt đã lùi lịch sử) mới cuộn tới mục đặt lịch
      if (to && to.charAt(0) === "#") setTimeout(function () { var el = document.querySelector(to); if (el) el.scrollIntoView({ behavior: "smooth" }); }, 320);
      return;
    }
    var g = e.target.closest(".ms-chip, .ms-subchip, .ms-tile");
    if (g) { var s = wrap.querySelector("#" + g.getAttribute("data-go")); if (s) scroller.scrollTo({ top: s.offsetTop - 4, behavior: "smooth" }); }
    var f = e.target.closest(".ms-f"), m = e.target.closest(".ms-m");
    if (f) popup(pop.hidden);
    else if (m) { var k = m.getAttribute("data-k"), v = +m.getAttribute("data-v"); sel[k] = sel[k] === v ? null : v; filter(); }
    else if (e.target.closest(".ms-any")) { sel.yen = sel.min = null; filter(); }
    else if (e.target.closest(".ms-see") || !e.target.closest(".ms-pop")) popup(false);
  });

  // lọc nhanh: giữ mục khớp mọi bộ lọc đang bật; nhóm không còn mục nào thì ẩn
  function filter() {
    var on = ["yen", "min"].filter(function (k) { return sel[k] != null; }), total = 0;
    wrap.querySelectorAll(".ms-m").forEach(function (b) { b.setAttribute("aria-pressed", String(sel[b.getAttribute("data-k")] === +b.getAttribute("data-v"))); });
    wrap.querySelectorAll(".ms-f").forEach(function (b) { var k = b.getAttribute("data-f"); b.classList.toggle("is-set", sel[k] != null); b.firstChild.textContent = sel[k] != null ? upTo(k, sel[k]) : L(M.mocs[k].t); });
    wrap.querySelectorAll(".ms-sec").forEach(function (sec) {
      if (sec.classList.contains("ms-coupon") || sec.classList.contains("ms-student") || sec.classList.contains("ms-over")) { sec.hidden = on.length > 0; return; }
      var shown = 0;
      sec.querySelectorAll(".ms-item").forEach(function (li) {
        var ok = on.every(function (k) { var v = li.getAttribute("data-" + k); return v !== "" && +v <= sel[k]; });
        li.hidden = !ok; if (ok) shown++;
      });
      sec.hidden = shown === 0; total += shown;
      sec.querySelectorAll('.ms-cat').forEach(function (cat) { cat.hidden = !cat.querySelector('.ms-item:not([hidden])'); });
      sec.querySelectorAll('.ms-subh').forEach(function (h) { h.hidden = on.length > 0; });
      sec.querySelectorAll('.ms-subchip').forEach(function (b) { var t = wrap.querySelector('#' + b.getAttribute('data-go')); b.hidden = !t || t.hidden; });
    });
    wrap.querySelector(".ms-empty").hidden = total > 0 || on.length === 0;
    wrap.querySelector(".ms-ask").textContent = on.length ? S.found.replace("{n}", total) : L(M.mocs.ask);
    wrap.querySelector(".ms-see").textContent = total ? S.see.replace("{n}", total) : S.none;
    if (on.length) scroller.scrollTop = 0;
    wrap.querySelectorAll(".ms-chip").forEach(function (c) { var s = wrap.querySelector("#" + c.getAttribute("data-go")); c.hidden = !s || s.hidden; });
    spy();
  }

  filter();

  // thanh nhóm tự sáng theo nhóm đang xem
  function spy() {
    var top = scroller.scrollTop + 40, cur = null;
    wrap.querySelectorAll(".ms-sec").forEach(function (s) { if (!s.hidden && s.offsetTop <= top) cur = s.id; });
    wrap.querySelectorAll(".ms-chip").forEach(function (c) {
      var on = c.getAttribute("data-go") === cur;
      c.classList.toggle("is-on", on);
      if (on) { var nav = c.parentNode; nav.scrollTo({ left: c.offsetLeft - 16, behavior: "smooth" }); }
    });
  }
  var t = 0;
  scroller.addEventListener("scroll", function () { if (!t) t = requestAnimationFrame(function () { t = 0; spy(); }); }, { passive: true });

  // mọi liên kết tới menu/ trên trang chủ → mở bảng (Ctrl/Cmd/Shift + bấm vẫn mở trang)
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest("a[href]");
    if (!a || a.hasAttribute("data-ms-skip") || wrap.contains(a)) return;
    var href = a.getAttribute("href");
    // menu/, menu/#coupon, menu/#g-nail, menu/#light… → mở bảng đúng phần
    var m = href.match(/(?:^|\/)menu\/(?:#([\w-]+))?$/);
    if (!m) return;
    e.preventDefault();
    open(m[1] ? "ms-" + m[1] : null);
  }, true);

  window.YUME_MENU_SHEET = { open: open, close: close };
  // mở thẳng từ liên kết ngoài (LINE, Google, QR): https://yumebeautyspa.com/#menu-list
  // bỏ #menu-list khỏi mục lịch sử gốc trước khi mở, để đóng bảng xong khách ở lại trang chủ (tải lại không tự bật bảng nữa)
  if (location.hash === "#menu-list") {
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    open();
  }
})();
