/* Yume – chữ 「夢」「魔法」 vàng lấp lánh + bụi tiên rơi (30/11/2026).
   Tự tìm mọi chữ 夢 / 魔法 trong nội dung trang (sau khi main.js đã điền chữ), bọc <span class="fairy">.
   Chữ: dải vàng chạy ánh sáng (CSS). Bụi tiên: hạt vàng hình sao nhỏ rơi nhẹ quanh chữ khi chữ đang hiện trên màn hình;
   rê chuột / chạm vào chữ thì rắc nhiều hơn. Khách bật "giảm chuyển động": chỉ còn chữ vàng, không có hạt. */
(function () {
  var RE = /(夢|魔法)/;
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, OPTION: 1, TITLE: 1, svg: 1 };
  var root = document.querySelector("main") || document.body;

  function wrap(node) {
    var parts = node.nodeValue.split(/(夢|魔法)/);
    if (parts.length < 2) return;
    var frag = document.createDocumentFragment();
    parts.forEach(function (p) {
      if (!p) return;
      if (RE.test(p) && p.length <= 2) {
        var s = document.createElement("span"); s.className = "fairy"; s.textContent = p; frag.appendChild(s);
      } else frag.appendChild(document.createTextNode(p));
    });
    node.parentNode.replaceChild(frag, node);
  }
  var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: function (n) {
      var el = n.parentNode;
      if (!el || SKIP[el.nodeName] || el.closest(".fairy, [data-no-fairy], .bgm-btn, .mascot")) return NodeFilter.FILTER_REJECT;
      return RE.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  var list = [], n;
  while ((n = walker.nextNode())) list.push(n);
  list.forEach(wrap);

  var words = Array.prototype.slice.call(document.querySelectorAll(".fairy"));
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  /* ---- bụi tiên ---- */
  var layer = document.createElement("div");
  layer.className = "fairy-layer"; layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);
  var alive = 0, MAX = window.matchMedia("(max-width: 760px)").matches ? 36 : 70;

  function dust(x, y, big) {
    if (alive >= MAX) return;
    var d = document.createElement("i");
    var star = Math.random() < 0.55;
    var size = (star ? 6 : 3) + Math.random() * (star ? 6 : 3) * (big ? 1.4 : 1);
    d.className = star ? "fd fd-star" : "fd";
    d.style.left = x + "px"; d.style.top = y + "px";
    d.style.width = d.style.height = size + "px";
    d.style.setProperty("--dx", ((Math.random() - 0.5) * (big ? 90 : 40)).toFixed(1) + "px");
    d.style.setProperty("--dy", (25 + Math.random() * (big ? 70 : 45)).toFixed(1) + "px");
    d.style.setProperty("--t", (1.1 + Math.random() * 1.1).toFixed(2) + "s");
    layer.appendChild(d); alive++;
    d.addEventListener("animationend", function () { d.remove(); alive--; });
  }
  function sprinkle(el, count, big) {
    var r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    for (var i = 0; i < count; i++) dust(r.left + Math.random() * r.width, r.top + r.height * (0.2 + Math.random() * 0.7), big);
  }

  // cho cô gái linh vật (mascot.js) rắc bụi tiên khi vẫy tay
  window.YUME_SPRINKLE = function (x, y, count) { for (var i = 0; i < count; i++) dust(x + (Math.random() - 0.5) * 30, y + (Math.random() - 0.5) * 20, true); };
  if (!words.length) return;

  var visible = new Set();
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target); });
    });
    words.forEach(function (w) { io.observe(w); });
  } else words.forEach(function (w) { visible.add(w); });

  setInterval(function () {
    if (document.hidden || document.documentElement.classList.contains("ms-open")) return;
    visible.forEach(function (w) { if (Math.random() < 0.55) sprinkle(w, 1, false); });
  }, 260);

  // ánh sáng chạy qua chữ mỗi 7 giây (chỉ chữ đang trên màn hình)
  function shine() { if (!document.hidden && !document.documentElement.classList.contains("ms-open")) visible.forEach(function (w) { w.classList.add("is-on"); }); }
  setInterval(shine, 7000); setTimeout(shine, 900);
  words.forEach(function (w) {
    w.addEventListener("animationend", function () { w.classList.remove("is-on"); });
    w.addEventListener("pointerenter", function () { sprinkle(w, 12, true); });
    w.addEventListener("click", function () { sprinkle(w, 16, true); });
  });
})();
