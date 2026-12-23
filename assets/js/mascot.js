/* Yume – bà chủ đứng chào khách ở góc trang (giám đốc 23/12/2026: thay cô gái hoạt hình bằng ảnh thật của bà chủ).
   Ảnh cắt nền từ ảnh chụp tại quán, không sửa mặt hay dáng. Việc: dẫn khách tới メニュー và ご予約 / liên hệ.
   - Quy tắc đứng (23/12, giám đốc: ưu tiên hiện, không lúc ẩn lúc hiện): màn hình rộng có lề trống thì đứng suốt trang.
     Màn hình hẹp thì theo khu: khu có data-stand (đầu trang dưới các nút, mẫu móng, giới thiệu, ảnh quán, các bước,
     địa chỉ, chân trang) đứng yên từ đầu tới cuối khu; bảng giá, lịch đặt hẹn, bản đồ, câu hỏi thì nhường chỗ hẳn.
     data-stand="A" = tính từ dưới phần tử A trong khu; data-stand-to="B" = tới ngay trên phần tử B. Nút nhạc theo cùng quy tắc (html.stand-off).
   - Lời nhắn tự mở mỗi loại đúng một lần rồi tự đóng; muốn xem lại thì bấm vào.
   - Đứng thở nhẹ; khách cuộn trang thì nghiêng theo; tới mục menu / đặt lịch thì đổi lời nhắn và nút.
   - Bấm vào: nhún chào, rắc bụi tiên, mở bong bóng lời nhắn có nút đi tới menu / đặt lịch.
   - Có nút × thu nhỏ (nhớ trong phiên). Giảm chuyển động: đứng yên, vẫn bấm được.
   Bản cô gái 3D cũ: xem git trước 23/12/2026. */
(function () {
  var BASE = document.documentElement.getAttribute("data-base") || "";
  var lang = document.documentElement.lang || "ja";
  var T = ({
    ja: { hi: "Yume へようこそ。\nまずはメニューをどうぞ。", menu: "ご予約はこちらから\n承ります。", book: "WEB予約は24時間受付中。\nご相談はLINEでどうぞ。",
          bMenu: "メニューはこちら", bBook: "WEB予約", bTel: "お電話", close: "閉じる", open: "ご案内を開く", name: "Yume ご案内係" },
    vi: { hi: "Chào mừng bạn đến Yume!\nXem bảng giá trước nhé.", menu: "Chọn được món chưa?\nĐặt lịch ở đây nha.", book: "Đặt lịch online 24/24,\nhỏi gì cứ nhắn LINE.",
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
  var mode = "", closedByUser = false, auto = 0, told = {}, standing = null, root = document.documentElement;
  var GUARD = window.YUME_GUARD;   // guard.js: giá, nút, ô ＋, lịch đặt hẹn không được che
  function blocked(el) { return !!GUARD && GUARD.hit(el.getBoundingClientRect(), -2); }
  try { closedByUser = sessionStorage.getItem("yume-guide") === "closed"; } catch (e) {}

  function link(href, text, dark) { return '<a class="m-btn' + (dark ? " m-dark" : "") + '" href="' + href + '">' + text + "</a>"; }
  function show(which, force) {
    if (!force && (closedByUser || told[which] || !standing || !bubble.hidden)) return;
    mode = which;
    say.textContent = T[which];
    if (window.YUME_LINKIFY) window.YUME_LINKIFY(say);   // chữ LINE trong lời nhắn bấm được
    if (which === "hi") acts.innerHTML = link(menuHref, T.bMenu, true) + link("#booking", T.bBook);
    else if (which === "menu") acts.innerHTML = link("#booking", T.bBook, true) + link(menuHref, T.bMenu);
    else acts.innerHTML = link("#booking", T.bBook, true) + (LINE ? '<a class="m-btn m-line" href="' + LINE + '" target="_blank" rel="noopener">LINE</a>' : link("tel:+817028136693", T.bTel));
    bubble.hidden = false;
    if (!force && blocked(bubble)) { bubble.hidden = true; return; }   // phía dưới đang có giá / nút: để lần dừng sau
    told[which] = 1;
    box.classList.remove("m-pop"); void box.offsetWidth; box.classList.add("m-pop");
    clearTimeout(auto); if (!force) auto = setTimeout(hide, 8000);
  }
  function hide() { clearTimeout(auto); bubble.hidden = true; }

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

  // Chỗ đứng: cả người phải nằm gọn trong khu có data-stand; khu liền nhau tính là một
  var WIDE = 1360, zones = [].map.call(document.querySelectorAll("[data-stand]"), function (el) {
    var from = el.getAttribute("data-stand"), to = el.getAttribute("data-stand-to");
    return { el: el, from: from && el.querySelector(from), to: to && el.querySelector(to) };
  });
  function inZone(y) {
    return zones.some(function (z) {
      var r = z.el.getBoundingClientRect(); if (!r.height) return false;
      return (z.from ? z.from.getBoundingClientRect().bottom : r.top) <= y && (z.to ? z.to.getBoundingClientRect().top : r.bottom) >= y;
    });
  }
  function place() {
    var ok = window.innerWidth >= WIDE;
    if (!ok) {
      var foot = window.innerHeight - parseFloat(getComputedStyle(box).bottom), head = foot - girl.offsetHeight;
      ok = inZone(head + 4) && inZone(foot - 4);
    }
    root.classList.toggle("in-hero", window.innerWidth < WIDE && !!zones[0] && zones[0].el.getBoundingClientRect().bottom > window.innerHeight * 0.6);
    if (ok === standing) return;
    standing = ok;
    if (!ok) hide();
    root.classList.toggle("stand-off", !ok);
  }
  var tick = 0;
  function look() { if (!tick) tick = requestAnimationFrame(function () { tick = 0; place(); }); }
  window.addEventListener("scroll", look, { passive: true });
  window.addEventListener("resize", look);
  window.addEventListener("load", look);
  place();

  // Lời nhắn: chào một lần; tới mục menu, tới mục đặt lịch thì nhắc thêm mỗi mục một lần, chỉ khi khách đã dừng cuộn
  var topic = "hi", rest = 0;
  function speak() { clearTimeout(rest); rest = setTimeout(function () { show(topic); }, 700); }
  setTimeout(function () { speak(); window.addEventListener("scroll", speak, { passive: true }); }, 2000);
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { topic = e.target.id === "menu" ? "menu" : "book"; speak(); } });
    }, { rootMargin: "-45% 0px -45% 0px" });
    ["menu", "flow", "booking", "access"].forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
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
    if (!busy && standing) { busy = true; requestAnimationFrame(sway); }
  }, { passive: true });
})();
