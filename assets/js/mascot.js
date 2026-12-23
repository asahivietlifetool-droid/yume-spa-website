/* Yume – cô gái linh vật (30/11/2026). Nhân vật vẽ mới hoàn toàn bằng SVG, nhiều lớp chuyển động lệch nhau (2.5D):
   tóc sau – người – đầu – tóc mái – tay khoe móng. Áo có logo bướm vàng + chữ "Yume Beauty Spa & Nail".
   Việc của cô: dẫn khách tới メニュー và ご予約 / liên hệ.
   - Mắt nhìn theo con trỏ, đầu nghiêng theo, chớp mắt; lơ lửng nhẹ.
   - Khách cuộn trang: nhún nhảy; tới mục menu / đặt lịch thì đổi lời nhắn và nút.
   - Bấm vào cô: vẫy tay, rắc bụi tiên, mở bong bóng lời nhắn có nút đi tới menu / đặt lịch.
   - Có nút × thu nhỏ (nhớ trong phiên). Giảm chuyển động: đứng yên, vẫn bấm được. */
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

  var SKIN = "#F7DDCD", HAIR = "#3B2724", BLOUSE = "#F3D3CC", GOLD = "#C8A04A";
  var svg =
    '<svg class="m-svg" viewBox="0 0 170 200" aria-hidden="true" focusable="false">' +
    '<defs>' +
      '<linearGradient id="mNail" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF4D2"/><stop offset=".45" stop-color="#E9B9A8"/><stop offset="1" stop-color="#C8A04A"/></linearGradient>' +
      '<radialGradient id="mFace" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#FCEADF"/><stop offset="1" stop-color="' + SKIN + '"/></radialGradient>' +
      '<linearGradient id="mHair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5A3A33"/><stop offset=".5" stop-color="' + HAIR + '"/><stop offset="1" stop-color="#2A1B19"/></linearGradient>' +
      '<linearGradient id="mBlouse" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8E1DB"/><stop offset="1" stop-color="#EBC3BA"/></linearGradient>' +
    '</defs>' +
    '<g class="m-hairback"><path d="M42 64C40 24 126 22 124 64C128 104 134 142 128 172L38 172C32 142 38 104 42 64Z" fill="url(#mHair)"/></g>' +
    '<g class="m-body">' +
      '<rect x="74" y="100" width="18" height="22" rx="7" fill="' + SKIN + '"/>' +
      '<path d="M28 200C28 156 48 132 72 124L83 136L94 124C118 132 138 156 138 200Z" fill="url(#mBlouse)"/>' +
      '<path d="M72 124L83 140L94 124" fill="' + SKIN + '" stroke="' + GOLD + '" stroke-width="1.2"/>' +
      '<image href="' + BASE + 'assets/img/icon-gold.svg" x="92" y="150" width="22" height="19"/>' +
      '<text x="103" y="178" text-anchor="middle" font-family="Shippori Mincho, serif" font-size="7.5" fill="' + GOLD + '" letter-spacing=".5">Yume</text>' +
      '<text x="103" y="185" text-anchor="middle" font-family="Noto Sans, sans-serif" font-size="3.2" fill="#A9823A" letter-spacing=".3">BEAUTY SPA &amp; NAIL</text>' +
    '</g>' +
    '<g class="m-head">' +
      '<path d="M52 68C52 42 114 42 114 68C114 92 100 106 83 108C66 106 52 92 52 68Z" fill="url(#mFace)"/>' +
      '<ellipse cx="66" cy="88" rx="5.5" ry="3.6" fill="#F2A6A6" opacity=".45"/><ellipse cx="100" cy="88" rx="5.5" ry="3.6" fill="#F2A6A6" opacity=".45"/>' +
      '<path d="M63 64Q69 61 75 63M91 63Q97 61 103 64" stroke="#5A3D36" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
      '<g class="m-eyes">' +
        '<g class="m-eye"><ellipse cx="69" cy="76" rx="4.4" ry="5.4" fill="#2B1E1E"/><circle class="m-glint" cx="70.4" cy="74.2" r="1.5" fill="#fff"/></g>' +
        '<g class="m-eye"><ellipse cx="97" cy="76" rx="4.4" ry="5.4" fill="#2B1E1E"/><circle class="m-glint" cx="98.4" cy="74.2" r="1.5" fill="#fff"/></g>' +
        '<path d="M63 72Q69 67 75.5 71.5M90.5 71.5Q97 67 103 72" stroke="#2B1E1E" stroke-width="1.7" fill="none" stroke-linecap="round"/>' +
      '</g>' +
      '<path d="M83 82q1.6 4 -1 5" stroke="#D9A894" stroke-width="1" fill="none" stroke-linecap="round"/>' +
      '<path class="m-mouth" d="M77 94Q83 99 89 94" stroke="#C25F6B" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
    '</g>' +
    '<g class="m-hairfront">' +
      '<path d="M52 64C53 36 78 31 90 35C103 33 115 46 114 64C107 54 98 47 88 49C81 58 67 61 52 64Z" fill="url(#mHair)"/>' +
      '<path d="M52 60C45 82 47 106 56 122C52 100 54 82 58 66Z" fill="url(#mHair)"/>' +
      '<path d="M114 60C121 82 119 106 110 122C114 100 112 82 108 66Z" fill="url(#mHair)"/>' +
      '<path d="M64 42C72 37 84 36 92 38" stroke="#7A5248" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>' +
      '<image href="' + BASE + 'assets/img/icon-gold.svg" x="98" y="36" width="17" height="15" transform="rotate(18 106 43)"/>' +
    '</g>' +
    '<g class="m-arm">' +
      '<path d="M116 138C128 130 136 114 138 98L149 100C147 120 139 140 126 152Z" fill="url(#mBlouse)"/>' +
      '<g class="m-hand">' +
        '<ellipse cx="144" cy="92" rx="8" ry="9" fill="' + SKIN + '"/>' +
        '<rect x="135.5" y="74" width="4" height="15" rx="2" fill="' + SKIN + '" transform="rotate(-12 137 82)"/>' +
        '<rect x="140.5" y="70" width="4" height="17" rx="2" fill="' + SKIN + '" transform="rotate(-4 142 78)"/>' +
        '<rect x="145.5" y="71" width="4" height="16" rx="2" fill="' + SKIN + '" transform="rotate(5 147 79)"/>' +
        '<rect x="150" y="75" width="3.8" height="13" rx="1.9" fill="' + SKIN + '" transform="rotate(14 152 82)"/>' +
        '<rect x="135.5" y="74" width="4" height="5" rx="2" fill="url(#mNail)" transform="rotate(-12 137 82)"/>' +
        '<rect x="140.5" y="70" width="4" height="5.2" rx="2" fill="url(#mNail)" transform="rotate(-4 142 78)"/>' +
        '<rect x="145.5" y="71" width="4" height="5.2" rx="2" fill="url(#mNail)" transform="rotate(5 147 79)"/>' +
        '<rect x="150" y="75" width="3.8" height="4.6" rx="1.9" fill="url(#mNail)" transform="rotate(14 152 82)"/>' +
        '<path class="m-twinkle" d="M156 66l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2z" fill="#F4D98A"/>' +
      '</g>' +
    '</g>' +
    '</svg>';

  var box = document.createElement("aside");
  box.className = "mascot";
  box.setAttribute("aria-label", T.name);
  box.innerHTML =
    '<div class="m-bubble" role="status" hidden>' +
      '<button type="button" class="m-x" aria-label="' + T.close + '">×</button>' +
      '<p class="m-say"></p>' +
      '<div class="m-acts"></div>' +
    '</div>' +
    '<button type="button" class="m-girl" aria-label="' + T.open + '">' + svg + '</button>';
  document.body.appendChild(box);

  var girl = box.querySelector(".m-girl"), bubble = box.querySelector(".m-bubble"), say = box.querySelector(".m-say"), acts = box.querySelector(".m-acts");
  var head = box.querySelector(".m-head"), eyes = box.querySelector(".m-eyes"), hairF = box.querySelector(".m-hairfront"), hairB = box.querySelector(".m-hairback");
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
    box.dispatchEvent(new Event("m-wave"));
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
        if (id === "menu") { show("menu"); wave(); box.dispatchEvent(new Event("m-dance")); }
        else if (id === "booking" || id === "access") show("book");
      });
    }, { rootMargin: "-45% 0px -45% 0px" });   // mục đang nằm giữa màn hình (mục menu dài hơn màn hình điện thoại)
    ["menu", "booking", "access"].forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  if (reduce) { box.classList.add("m-still"); return; }

  /* Cô gái 3D thật (WebGL + three.js, assets/js/mascot3d.js). Máy không có WebGL hoặc tải lỗi → giữ hình 2.5D. */
  var is3d = false;
  (function try3D() {
    try { var c = document.createElement("canvas"); if (!(c.getContext("webgl2") || c.getContext("webgl"))) return; } catch (e) { return; }
    var dyn;
    try { dyn = new Function("u", "return import(u)"); } catch (e) { return; }   // trình duyệt quá cũ: không có import()
    var url = new URL(BASE + "assets/js/mascot3d.js", location.href).href;
    var start = function () {
      dyn(url).then(function (mod) {
        box.classList.add("is-3d");
        mod.create(girl, box);
        is3d = true;
      }).catch(function () { box.classList.remove("is-3d"); });
    };
    // Bản 3D nặng: chỉ tải sau thao tác đầu tiên của khách và khi trang đã đứng yên 0,8 giây (23/12/2026). Trước đó là hình 2.5D.
    var wait = 0, evs = ["scroll", "pointerdown", "pointermove", "keydown"];
    function quiet() {
      clearTimeout(wait);
      wait = setTimeout(function () {
        if (document.readyState !== "complete" || box.classList.contains("is-away")) { quiet(); return; }
        evs.forEach(function (n) { window.removeEventListener(n, quiet); });
        if (window.requestIdleCallback) requestIdleCallback(start, { timeout: 3000 }); else start();
      }, 800);
    }
    evs.forEach(function (n) { window.addEventListener(n, quiet, { passive: true }); });
  })();

  // chớp mắt
  (function blink() {
    setTimeout(function () { eyes.classList.add("m-blink"); setTimeout(function () { eyes.classList.remove("m-blink"); blink(); }, 140); }, 2500 + Math.random() * 3000);
  })();

  // mắt + đầu nhìn theo con trỏ; các lớp lệch nhau tạo chiều sâu
  var tx = 0, ty = 0, cx = 0, cy = 0;
  window.addEventListener("pointermove", function (e) {
    var r = girl.getBoundingClientRect();
    var dx = e.clientX - (r.left + r.width * 0.5), dy = e.clientY - (r.top + r.height * 0.35);
    var d = Math.max(1, Math.sqrt(dx * dx + dy * dy));
    tx = dx / d * Math.min(1, d / 300); ty = dy / d * Math.min(1, d / 300);
  }, { passive: true });

  // cuộn trang: nhún nhảy + nghiêng theo hướng cuộn
  var lastY = window.scrollY, lean = 0, hopT = 0;
  window.addEventListener("scroll", function () {
    var y = window.scrollY, v = y - lastY; lastY = y;
    lean = Math.max(-1, Math.min(1, lean + v * 0.02));
    var now = Date.now();
    if (Math.abs(v) > 6 && now - hopT > 900) { hopT = now; box.classList.remove("m-hop"); void box.offsetWidth; box.classList.add("m-hop"); box.dispatchEvent(new Event("m-hop")); }
  }, { passive: true });

  (function loop() {
    if (is3d) { girl.style.transform = ""; return; }   // bản 3D tự chuyển động
    requestAnimationFrame(loop);
    if (document.hidden || box.classList.contains("is-away")) return;
    cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08; lean *= 0.92;
    eyes.setAttribute("transform", "translate(" + (cx * 1.8).toFixed(2) + " " + (cy * 1.4).toFixed(2) + ")");
    var rot = (cx * 7 + lean * 4).toFixed(2);
    head.setAttribute("transform", "rotate(" + rot + " 83 100) translate(" + (cx * 1.5).toFixed(2) + " " + (cy * 1).toFixed(2) + ")");
    hairF.setAttribute("transform", "rotate(" + rot + " 83 100) translate(" + (cx * 2.6).toFixed(2) + " " + (cy * 1.4).toFixed(2) + ")");
    hairB.setAttribute("transform", "rotate(" + (rot * 0.6).toFixed(2) + " 83 110) translate(" + (cx * -1.2).toFixed(2) + " 0)");
    girl.style.transform = "rotate(" + (lean * 3).toFixed(2) + "deg)";
  })();
})();
