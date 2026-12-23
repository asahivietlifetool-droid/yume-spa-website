/* Yume – bà chủ đứng chào khách ở góc trang (giám đốc 23/12/2026: thay cô gái hoạt hình bằng ảnh thật của bà chủ).
   Ảnh cắt nền từ ảnh chụp tại quán, không sửa mặt hay dáng. Việc: dẫn khách tới メニュー và ご予約 / liên hệ.
   - Đứng thở nhẹ; khách cuộn trang thì nghiêng theo; tới mục menu / đặt lịch thì đổi lời nhắn và nút.
   - Bấm vào: nhún chào, rắc bụi tiên, mở bong bóng lời nhắn có nút đi tới menu / đặt lịch.
   - Có nút × thu nhỏ (nhớ trong phiên). Giảm chuyển động: đứng yên, vẫn bấm được.
   Bản cô gái 3D cũ: xem git trước 23/12/2026. */
(function () {
  var BASE = document.documentElement.getAttribute("data-base") || "";
  var lang = document.documentElement.lang || "ja";
  var T = ({
    ja: { hi: "Yume へようこそ。\nまずはメニューをご覧くださいませ。", menu: "気になるメニューはございましたか？\nご予約はこちらから承ります。", book: "WEB予約は24時間承っております。\nご相談はLINEにてお気軽にどうぞ。",
          bMenu: "メニューはこちら", bBook: "WEB予約", bTel: "お電話", close: "閉じる", open: "ご案内を開く", name: "Yume ご案内係" },
    vi: { hi: "Chào mừng bạn đến Yume!\nXem bảng giá trước nhé.", menu: "Bạn thích dịch vụ nào chưa?\nĐặt lịch ở đây nha.", book: "Đặt lịch online 24/24,\ncần hỏi gì cứ nhắn LINE nhé.",
          bMenu: "Xem bảng giá", bBook: "Đặt lịch", bTel: "Gọi", close: "Đóng", open: "Mở hướng dẫn", name: "Hướng dẫn Yume" },
    en: { hi: "Welcome to Yume!\nTake a look at our menu.", menu: "Found something you like?\nBook here.", book: "Book online 24/7,\nor message us on LINE.",
          bMenu: "See menu", bBook: "Book online", bTel: "Call", close: "Close", open: "Open guide", name: "Yume guide" }
  })[lang] || null;
  if (!T) return;
  if (document.documentElement.getAttribute("data-lab") === "receptionist") return;   // đang xem bản thử lễ tân video
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var menuHref = "menu/";   // cùng thư mục ngôn ngữ (vi/menu/, en/menu/); menu-sheet.js mở bảng menu ngay trên trang
  var LINE = (window.YUME && window.YUME.links && window.YUME.links.line && !/XXXX/.test(window.YUME.links.line)) ? window.YUME.links.line : "";

  var photo = '<img class="m-photo" src="' + BASE + 'assets/img/photos/yume-okami-half-360.webp" width="360" height="511" alt="" decoding="async" fetchpriority="low">';

  var box = document.createElement("aside");
  box.className = "mascot";
  box.setAttribute("aria-label", T.name);
  box.innerHTML =
    '<div class="m-bubble" role="status" hidden>' +
      '<button type="button" class="m-x" aria-label="' + T.close + '">×</button>' +
      '<p class="m-say"></p>' +
      '<div class="m-acts"></div>' +
    '</div>' +
    '<button type="button" class="m-girl" aria-label="' + T.open + '">' + photo + '</button>';
  document.body.appendChild(box);

  var girl = box.querySelector(".m-girl"), bubble = box.querySelector(".m-bubble"), say = box.querySelector(".m-say"), acts = box.querySelector(".m-acts");
  var mode = "", closedByUser = false, forced = false, wanted = "";
  var GUARD = window.YUME_GUARD;   // guard.js: giá, nút, ô ＋, lịch đặt hẹn không được che (23/12/2026)
  function blocked(el) { return !!GUARD && GUARD.hit(el.getBoundingClientRect(), -2); }
  try { closedByUser = sessionStorage.getItem("yume-guide") === "closed"; } catch (e) {}

  function link(href, text, dark) { return '<a class="m-btn' + (dark ? " m-dark" : "") + '" href="' + href + '">' + text + "</a>"; }
  function show(which, force) {
    if (closedByUser && !force) return;
    if (box.classList.contains("is-away") && !force) { wanted = which; return; }
    if (mode === which && !bubble.hidden) return;
    mode = which;
    say.textContent = T[which];
    if (window.YUME_LINKIFY) window.YUME_LINKIFY(say);   // chữ LINE trong lời nhắn bấm được
    if (which === "hi") acts.innerHTML = link(menuHref, T.bMenu, true) + link("#booking", T.bBook);
    else if (which === "menu") acts.innerHTML = link("#booking", T.bBook, true) + link(menuHref, T.bMenu);
    else acts.innerHTML = link("#booking", T.bBook, true) + (LINE ? '<a class="m-btn m-line" href="' + LINE + '" target="_blank" rel="noopener">LINE</a>' : link("tel:+817028136693", T.bTel));
    bubble.hidden = false; forced = !!force; wanted = "";
    if (!force && blocked(bubble)) { bubble.hidden = true; wanted = which; return; }   // đang có giá / nút phía dưới: đợi chỗ trống
    box.classList.remove("m-pop"); void box.offsetWidth; box.classList.add("m-pop");
  }
  function hide() { bubble.hidden = true; }

  function wave() {
    if (reduce) return;
    box.classList.remove("m-wave"); void box.offsetWidth; box.classList.add("m-wave");
    var r = girl.getBoundingClientRect();
    if (window.YUME_SPRINKLE) window.YUME_SPRINKLE(r.left + r.width * 0.85, r.top + r.height * 0.35, 10);
  }

  girl.addEventListener("click", function () {
    closedByUser = false; try { sessionStorage.removeItem("yume-guide"); } catch (e) {}
    wave();
    if (bubble.hidden) show(mode || "hi", true); else hide();
  });
  box.querySelector(".m-x").addEventListener("click", function () {
    hide(); closedByUser = true; try { sessionStorage.setItem("yume-guide", "closed"); } catch (e) {}
  });

  // Cuộn tới đâu, xem lại chỗ đứng tới đó: nằm trên giá / nút thì cả cô gái và bong bóng ẩn đi, trống chỗ thì hiện lại
  if (GUARD) {
    var lastTop = window.scrollY;
    GUARD.watch(function (moving) {
      if (Math.abs(window.scrollY - lastTop) > 40) { forced = false; lastTop = window.scrollY; }
      var off = blocked(girl);
      if (off && !(forced && !bubble.hidden)) { if (!bubble.hidden) hide(); box.classList.add("is-away"); return; }
      if (!off && !moving) box.classList.remove("is-away");
      if (!bubble.hidden && !forced && blocked(bubble)) hide();
      else if (!moving && !off && wanted && bubble.hidden) show(wanted);
    });
  }

  // lời chào sau 2,5 giây
  setTimeout(function () { show("hi"); wave(); }, 2500);
  if (window.matchMedia("(max-width: 760px)").matches) {
    // điện thoại: bong bóng tự thu sau 7 giây để không che nội dung
    var auto; new MutationObserver(function () { clearTimeout(auto); if (!bubble.hidden) auto = setTimeout(hide, 7000); }).observe(bubble, { attributes: true, attributeFilter: ["hidden"] });
  }

  // đổi lời nhắn theo mục khách đang xem
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        if (id === "menu") { show("menu"); wave(); }
        else if (id === "booking" || id === "access") show("book");
      });
    }, { rootMargin: "-45% 0px -45% 0px" });   // mục đang nằm giữa màn hình (mục menu dài hơn màn hình điện thoại)
    ["menu", "booking", "access"].forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  if (reduce) { box.classList.add("m-still"); return; }

  // cuộn trang: nghiêng nhẹ theo hướng cuộn
  var lastY = window.scrollY, lean = 0, busy = false;
  function sway() {
    lean *= 0.9;
    girl.style.transform = Math.abs(lean) < 0.02 ? "" : "rotate(" + (lean * 3).toFixed(2) + "deg)";
    if (Math.abs(lean) < 0.02 || document.hidden) { busy = false; return; }
    requestAnimationFrame(sway);
  }
  window.addEventListener("scroll", function () {
    var y = window.scrollY; lean = Math.max(-1, Math.min(1, lean + (y - lastY) * 0.015)); lastY = y;
    if (!busy && !box.classList.contains("is-away")) { busy = true; requestAnimationFrame(sway); }
  }, { passive: true });
})();
