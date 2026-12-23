/* Yume – vùng không được che (23/12/2026, giám đốc duyệt "Sửa cả 6 việc"): giá tiền, nút, liên kết, ô ＋, lịch đặt hẹn.
   Cô gái linh vật, bong bóng lời nhắn và nút nhạc tự ẩn khi nằm trên các vùng này, trống chỗ thì hiện lại;
   đàn bướm mờ dần khi bay qua. Dùng chung cho mascot.js, soft-bg.js, ambient.js. Tệp này phải nạp trước ba tệp đó.
   YUME_GUARD.hit(rect, pad): rect tính theo màn hình, trả về true nếu chạm vùng cần giữ.
   YUME_GUARD.watch(fn): gọi fn(dangCuon) mỗi khi vị trí thay đổi (đang cuộn: tối đa 7 lần/giây; dừng cuộn: 1 lần). */
(function () {
  var PICK = "a, button, summary, input, select, textarea, iframe, .bk-embed, " +
    "h2, h3, .hero p, .hero-quick div, .mm-tag, .mi-n, .mi-t, .model-tag, .fm-yen, .fm-from, .fm-min, .fm-price, .svc-from, .price-list li, .m-price, .mi-p, .hm-row, .mm-note, .bk-steps, .bk-side .note";
  var SKIP = ".mascot, .bgm-btn, .quickbar, .top, .topbar, .lightbox, .rcp, .ms, [hidden]";
  var TALL = 120;   // thẻ có ảnh lớn (ô menu, dải mẫu móng): chỉ giữ phần chữ, không giữ cả ảnh
  var list = [], subs = [], timer = 0, last = 0, stop = 0;

  function add(el, sy, sx) {
    if (el.checkVisibility && !el.checkVisibility()) return;
    var r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return;
    if (r.height > TALL && /^(A|BUTTON|LI)$/.test(el.nodeName)) {
      var kids = el.querySelectorAll("b, strong, small, em, span, p");
      for (var i = 0; i < kids.length; i++) {
        var k = kids[i].getBoundingClientRect();
        if (k.width >= 4 && k.height >= 4 && k.height <= TALL) list.push([k.top + sy, k.bottom + sy, k.left + sx, k.right + sx]);
      }
      return;
    }
    list.push([r.top + sy, r.bottom + sy, r.left + sx, r.right + sx]);
  }
  function measure() {
    timer = 0; list = [];
    var sy = window.scrollY, sx = window.scrollX, els = document.querySelectorAll(PICK);
    for (var i = 0; i < els.length; i++) if (!els[i].closest(SKIP)) add(els[i], sy, sx);
    list.sort(function (a, b) { return a[0] - b[0]; });
    tell(false);
  }
  function later() { if (!timer) timer = setTimeout(measure, 160); }
  function tell(moving) { for (var i = 0; i < subs.length; i++) subs[i](moving); }

  window.YUME_GUARD = {
    hit: function (r, pad) {
      pad = pad || 0;
      var t = r.top + window.scrollY - pad, b = r.bottom + window.scrollY + pad, l = r.left - pad, e = r.right + pad;
      for (var i = 0; i < list.length; i++) {
        var x = list[i];
        if (x[0] >= b) break;
        if (x[1] > t && x[3] > l && x[2] < e) return true;
      }
      return false;
    },
    watch: function (fn) { subs.push(fn); fn(false); }
  };

  window.addEventListener("scroll", function () {
    clearTimeout(stop); stop = setTimeout(function () { tell(false); }, 180);
    var now = Date.now();
    if (now - last > 140) { last = now; tell(true); }
  }, { passive: true });
  if ("ResizeObserver" in window) new ResizeObserver(later).observe(document.body);
  window.addEventListener("resize", later);
  window.addEventListener("load", later);
  document.addEventListener("toggle", later, true);      // mở / đóng ô ＋
  document.addEventListener("click", function () { setTimeout(later, 60); });
  document.addEventListener("transitionend", function (e) { if (e.target.classList && e.target.classList.contains("rv-in")) later(); });   // khối vừa trượt vào chỗ
  later();
})();
