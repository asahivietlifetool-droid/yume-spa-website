/* Yume Spa – gallery, lightbox, tilt cards, cards fading in on scroll.
   Reduced motion or an old browser → static page. */
(function () {
  var G = window.YUME_GALLERY || { slots: 3, space: [], nails: [], guests: [] };
  /* Trang /vi/ và /en/ nằm trong thư mục con: đường dẫn ảnh phải lùi một cấp (tools/build.mjs đặt data-base). */
  var BASE = document.documentElement.getAttribute("data-base") || "";
  function asset(p) { return /^(https?:)?\/\//.test(p) || p.charAt(0) === "/" ? p : BASE + p; }

  /* ---- gallery render (always, no GSAP needed) ---- */
  function t(key) { var l = document.documentElement.lang || "ja"; var d = (window.YUME.t[l] || window.YUME.t.ja); return d[key] || window.YUME.t.ja[key] || ""; }
  function renderGallery() {
    var root = document.getElementById("gallery-groups"); if (!root) return;
    // Chưa có ảnh thật nào: giữ mục Gallery ẩn (không hiện ô trống "準備中" trông như trang chưa xong).
    var total = ["space", "nails", "guests"].reduce(function (n, g) { return n + ((G[g] || []).length); }, 0);
    var sec = document.getElementById("gallery"), nav = document.querySelector('a[href="#gallery"]');
    if (!total) { if (sec) sec.hidden = true; if (nav) nav.hidden = true; return; }
    if (sec) sec.hidden = false; if (nav) nav.hidden = false;
    root.innerHTML = "";
    ["space", "nails", "guests"].forEach(function (g) {
      var wrap = document.createElement("div"); wrap.className = "gallery-group";
      var h = document.createElement("h3"); h.innerHTML = "<i aria-hidden='true'></i>" + t("gallery." + g);
      var grid = document.createElement("div"); grid.className = "tilt-grid";
      var items = G[g] || [];
      if (!items.length) return;  // 18/12/2026: nhóm chưa có ảnh thì không hiện ô trống
      var n = Math.max(items.length, G.slots || 0);
      for (var i = 0; i < n; i++) {
        var it = items[i], alt = it && it.alt ? (typeof it.alt === "string" ? it.alt : it.alt[document.documentElement.lang] || it.alt.ja) : "";
        if (it) {
          var b = document.createElement("button"); b.type = "button"; b.className = "tilt"; b.setAttribute("data-full", asset(it.src));
          b.innerHTML = "<img loading='lazy' src='" + asset(it.src) + "' alt='" + alt + "' width='800' height='1000'><span class='shine' aria-hidden='true'></span>" + (alt ? "<span class='cap'>" + alt + "</span>" : "");
          grid.appendChild(b);
        } else {
          var d = document.createElement("div"); d.className = "tilt placeholder"; d.setAttribute("aria-hidden", "true");
          d.innerHTML = "<img src='" + asset("assets/img/icon-gold.svg") + "' alt=''><span>" + t("gallery.soon") + "</span>";
          grid.appendChild(d);
        }
      }
      wrap.appendChild(h); wrap.appendChild(grid); root.appendChild(wrap);
    });
  }
  renderGallery();
  document.querySelectorAll(".lang button").forEach(function (b) { b.addEventListener("click", function () { setTimeout(renderGallery, 0); }); });

  /* ---- lightbox ---- */
  var lb = document.getElementById("lightbox");
  if (lb) {
    var lbImg = lb.querySelector("img"), lbFrom = null;
    var BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
    function closeLb() { lb.hidden = true; lbImg.src = BLANK; if (lbFrom && lbFrom.focus) lbFrom.focus(); lbFrom = null; }
    document.addEventListener("click", function (e) {
      var card = e.target.closest(".tilt[data-full]");
      if (card) { lbFrom = card; lbImg.src = card.getAttribute("data-full"); lbImg.alt = card.querySelector("img").alt; lb.hidden = false; lb.querySelector(".lightbox-close").focus(); }
      else if (!lb.hidden && (e.target === lb || e.target.closest(".lightbox-close"))) closeLb();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLb(); });
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer: fine)").matches;

  /* ---- tilt cards (desktop only) ---- */
  if (fine && !reduce) {
    document.addEventListener("mousemove", function (e) {
      var card = e.target.closest(".tilt"); if (!card) return;
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = "rotateX(" + (-y * 10) + "deg) rotateY(" + (x * 12) + "deg) translateZ(6px)";
      card.style.boxShadow = "0 24px 48px rgba(43,36,52,.22)";
    });
    document.addEventListener("mouseout", function (e) {
      var card = e.target.closest(".tilt"); if (!card) return;
      if (e.relatedTarget && card.contains(e.relatedTarget)) return;
      card.style.transform = ""; card.style.boxShadow = "";
    });
  }

  /* ---- hiện dần khi cuộn tới (CSS .rv / .rv-in) – 23/12/2026: bỏ thư viện GSAP cho trang nhẹ; tiêu đề đầu trang chạy bằng CSS ---- */
  if (reduce || !("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("rv-in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".menu-card, .gallery-group, .steps li, .opening-card").forEach(function (el) {
    if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add("rv"); io.observe(el); }
  });
})();
