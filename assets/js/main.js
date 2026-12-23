(function () {
  var Y = window.YUME;
  var current = "ja";

  function t(key) {
    var d = Y.t[current];
    return (d && d[key] != null) ? d[key] : (Y.t.ja[key] != null ? Y.t.ja[key] : "");
  }

  function yen(n) { return "¥" + n.toLocaleString("ja-JP"); }

  function renderMenu() {
    var grid = document.getElementById("menu-grid");
    if (!grid || grid.getAttribute("data-static")) return;  // trang tĩnh theo ngôn ngữ đã có bảng giá đầy đủ
    grid.innerHTML = "";
    Y.menu.forEach(function (cat) {
      var card = document.createElement("div");
      card.className = "menu-card " + cat.id;
      var h = document.createElement("h3");
      h.innerHTML = "<i aria-hidden='true'></i>" + t("menu." + cat.id);
      var d = document.createElement("p");
      d.className = "d";
      d.textContent = t("menu." + cat.id + ".d");
      if (cat.soon) {
        // Nhóm đang chuẩn bị: không hiện giá.
        var soon = document.createElement("p");
        soon.className = "soon";
        soon.textContent = t("menu.soon");
        card.className += " is-soon";
        card.appendChild(h); card.appendChild(d); card.appendChild(soon);
        grid.appendChild(card);
        return;
      }
      var ul = document.createElement("ul");
      ul.className = "price-list";
      cat.items.forEach(function (it) {
        if (it.hidden) return;
        var li = document.createElement("li");
        var n = document.createElement("span"); n.className = "n"; n.textContent = t("menu." + it.key);
        var tm = document.createElement("span"); tm.className = "t"; tm.textContent = t("menu." + it.key + ".t") + t("menu.min");
        var p = document.createElement("span"); p.className = "p";
        if (it.ask) p.innerHTML = "<small>" + ({ ja: "店頭でご案内", vi: "Tư vấn tại quán", en: "Ask at the salon" }[current] || "店頭でご案内") + "</small>";
        else p.innerHTML = (it.from ? "<small>" + t("menu.from") + "</small>" : "") + yen(it.price);
        li.appendChild(n); li.appendChild(p); li.appendChild(tm);
        ul.appendChild(li);
      });
      card.appendChild(h); card.appendChild(d); card.appendChild(ul);
      grid.appendChild(card);
    });
  }

  function applyLang(lang) {
    current = Y.t[lang] ? lang : "ja";
    document.documentElement.lang = current;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (v) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n-alt"));
      if (v) el.setAttribute("alt", v);
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === current ? "true" : "false");
    });
    renderMenu();
    try { localStorage.setItem("yume-lang", current); } catch (e) {}
  }

  function wireLinks() {
    var line = document.getElementById("line-link");
    var cta = document.getElementById("cta-line");
    var fb = document.getElementById("fb-link");
    // Nút ở mục "オープン記念" luôn dẫn tới giá lần đầu trên trang menu (menu/#coupon), không đổi sang LINE.
    var hasLine = Y.links.line && Y.links.line.indexOf("XXXX") === -1;
    // LINE là kênh liên hệ chính (giám đốc 29/11): có link thì hiện mọi nút LINE và thay nút điện thoại ở đầu trang / thanh dưới.
    document.querySelectorAll(".js-line, .js-line-box").forEach(function (el) { if (hasLine) { if (el.tagName === "A") el.href = Y.links.line; el.hidden = false; } });
    if (hasLine) document.querySelectorAll(".js-tel").forEach(function (el) { el.hidden = true; });
    if (hasLine) {
      if (line) line.href = Y.links.line;   // nút LINE trùng ở cột liên hệ đã bỏ 30/11 (đã có hộp LINE + QR ngay trên)
    } else {
      // Chưa có LINE chính thức: ẩn nút LINE (không để nút "LINEで予約する" gọi điện thoại).
      if (line && line.parentNode) line.parentNode.style.display = "none";
    }
    // Chưa có link fanpage thật (chỉ là trang chủ facebook.com): ẩn nút Facebook.
    if (Y.links.facebook && !/^https?:\/\/(www\.)?facebook\.com\/?$/.test(Y.links.facebook)) fb.href = Y.links.facebook;
    else if (fb && fb.parentNode) fb.parentNode.style.display = "none";
    if (Y.links.map) {
      var map = document.getElementById("map");
      map.innerHTML = "<iframe loading='lazy' referrerpolicy='no-referrer-when-downgrade' src='" + Y.links.map + "' title='Map'></iframe>";
    }
  }

  // Ngôn ngữ của trang do ĐỊA CHỈ quyết định (/ = tiếng Nhật, /vi/, /en/), không tự đổi theo trình duyệt.
  // Nhờ vậy Google và trợ lý AI đọc đúng từng bản. Trang do tools/build.mjs dựng có data-page-lang.
  var fixed = document.documentElement.getAttribute("data-page-lang");
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      var href = b.getAttribute("data-href");
      if (fixed && href != null) {
        if (b.getAttribute("data-lang") !== fixed) { location.href = href + location.hash; }
        return;
      }
      applyLang(b.getAttribute("data-lang"));
    });
  });

  applyLang(fixed || "ja");

  // Khách dùng trình duyệt tiếng Việt hoặc tiếng Anh: chỉ làm nổi nút ngôn ngữ của họ, không đổi nội dung trang.
  if (fixed) {
    var nav = (navigator.language || "").toLowerCase();
    var hint = nav.indexOf("vi") === 0 ? "vi" : (nav.indexOf("en") === 0 ? "en" : (nav.indexOf("ja") === 0 ? "ja" : ""));
    if (hint && hint !== fixed) {
      var btn = document.querySelector('.lang button[data-lang="' + hint + '"]');
      if (btn) btn.classList.add("suggest");
    }
  }
  wireLinks();

  // 1/12/2026 (giám đốc): bấm vào BẤT CỨ thứ gì liên quan tới LINE cũng mở link kết bạn.
  // Mọi chữ "LINE" nằm trong câu chữ (không nằm sẵn trong liên kết/nút) → thành liên kết LINE.
  // Các khung chữ được viết lại sau (lời cô gái, lễ tân) gọi lại window.YUME_LINKIFY(khung).
  var LINE = Y.links.line && Y.links.line.indexOf("XXXX") === -1 ? Y.links.line : "";
  window.YUME_LINE = LINE;
  window.YUME_LINKIFY = function (root) {
    if (!LINE || !root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || /^(SCRIPT|STYLE|TITLE|TEXTAREA|OPTION)$/.test(p.nodeName) || p.closest("a, button, .line-auto")) return NodeFilter.FILTER_REJECT;
        return /LINE/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    var list = [], n;
    while ((n = walker.nextNode())) list.push(n);
    list.forEach(function (node) {
      var frag = document.createDocumentFragment();
      node.nodeValue.split(/(LINE)/).forEach(function (part) {
        if (part === "LINE") {
          var a = document.createElement("a");
          a.className = "line-auto"; a.href = LINE; a.target = "_blank"; a.rel = "noopener"; a.textContent = "LINE";
          frag.appendChild(a);
        } else if (part) frag.appendChild(document.createTextNode(part));
      });
      node.parentNode.replaceChild(frag, node);
    });
  };
  window.YUME_LINKIFY(document.querySelector("main"));
  window.YUME_LINKIFY(document.querySelector("footer"));
  // Hộp LINE ở mục ご予約: bấm vào chỗ nào trong hộp (nhãn, mã QR, ghi chú) cũng mở LINE
  document.querySelectorAll(".js-line-box").forEach(function (box) {
    if (!LINE) return;
    box.classList.add("is-link");
    box.addEventListener("click", function (e) { if (!e.target.closest("a")) window.open(LINE, "_blank", "noopener"); });
  });
})();

// Video chăm sóc da mặt (19/12/2026): không tiếng, chỉ tải và chạy khi cuộn tới, dừng khi ra khỏi màn hình;
// nút dừng/phát (WCAG 2.2.2); người dùng chọn giảm chuyển động thì không tự chạy.
document.querySelectorAll(".fm-video").forEach(function (box) {
  var v = box.querySelector("video"), btn = box.querySelector(".fm-toggle");
  if (!v || !btn) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var held = reduce, seen = false;
  function show() {
    var paused = v.paused;
    btn.classList.toggle("is-paused", paused);
    btn.setAttribute("aria-label", btn.getAttribute(paused ? "data-play" : "data-pause"));
  }
  function play() { var p = v.play(); if (p && p.catch) p.catch(function () { show(); }); }
  v.addEventListener("play", show); v.addEventListener("pause", show);
  btn.hidden = false; show();
  btn.addEventListener("click", function () { if (v.paused) { held = false; play(); } else { held = true; v.pause(); } });
  if (!("IntersectionObserver" in window)) { if (!held) play(); return; }
  new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { seen = true; if (!held) play(); }
      else if (seen && !v.paused) { v.pause(); }
    });
  }, { threshold: 0.35 }).observe(v);
});

/* Điện thoại: linh vật và nút nhạc tạm ẩn khi nút đặt lịch / ô ネイルモデル ở đầu trang đang nằm ngay dưới chúng,
   để không che nút (21/12/2026). Cuộn qua là hiện lại. CSS: html.cta-near */
(function () {
  if (!("IntersectionObserver" in window)) return;
  var els = document.querySelectorAll(".hero-actions-4, .hero-model"); if (!els.length) return;
  var seen = [];
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { var k = seen.indexOf(e.target); if (e.isIntersecting && k < 0) seen.push(e.target); if (!e.isIntersecting && k >= 0) seen.splice(k, 1); });
    document.documentElement.classList.toggle("cta-near", seen.length > 0);
  }, { rootMargin: "-72% 0px 0px 0px" });
  els.forEach(function (el) { io.observe(el); });
})();

/* Lịch đặt hẹn Square: chỉ tải khi khách sắp xem tới hoặc bấm nút đặt lịch (23/12/2026: trang chủ mở nhẹ hơn trên điện thoại).
   Cùng địa chỉ với đoạn mã nhúng của Square (đoạn đó chỉ chèn khung này). Khung có chiều cao cố định trong CSS nên trang không giật. */
(function () {
  var box = document.getElementById("bk-embed"), src = box && box.getAttribute("data-src"); if (!src) return;
  var done = false, io = null;
  function load() {
    if (done) return; done = true; if (io) io.disconnect();
    var f = document.createElement("iframe"), d = window.YUME.t[document.documentElement.lang] || window.YUME.t.ja;
    f.src = src; f.title = d["cta.web"]; f.setAttribute("allow", "payment app.squareup.com");
    f.style.cssText = "width:100%;height:100%;min-height:500px;border:0";
    box.appendChild(f);
  }
  ["pointerdown", "click"].forEach(function (n) {
    document.addEventListener(n, function (e) { if (!done && e.target.closest && e.target.closest('a[href$="#booking"]')) load(); }, true);
  });
  if (location.hash === "#booking" || !("IntersectionObserver" in window)) { load(); return; }
  io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) load(); }, { rootMargin: "1400px 0px" });
  io.observe(box);
})();
