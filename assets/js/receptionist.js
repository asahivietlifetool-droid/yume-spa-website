/* Yume – BẢN THỬ "lễ tân video" (30/11/2026, theo ChatGPT YUME-3D-01: CONDITIONAL GO FOR PROTOTYPE ONLY).
   Chỉ bật khi mở trang với ?lab=receptionist (nhớ trong phiên; ?lab=off để tắt). Khách bình thường không thấy.
   Khi bật: không nạp cô gái 3D (mascot.js tự bỏ qua), thay bằng:
   - Ô tròn nhỏ ở góc dưới phải (ảnh tĩnh của lễ tân) + lời chào một lần.
   - Chạm / bấm → mở thẻ: video clip (không tiếng, có phụ đề), 3 nút メニュー / WEB予約 / LINE, nút 閉じる 44px.
   - Clip đổi theo mục khách đang xem: chào → menu → đặt lịch → liên hệ.
   - Chỉ tải clip khi cần (không tải trước); iPhone dùng .mov HEVC có nền trong suốt, máy khác dùng .webm VP9 có nền trong suốt;
     clip lỗi / chưa có / khách bật giảm chuyển động hoặc tiết kiệm dữ liệu → giữ ảnh tĩnh.
   Tệp clip đặt ở assets/receptionist/: greet.mov|webm, menu.mov|webm, book.mov|webm, contact.mov|webm, poster.webp.
   Chưa có video nhân viên (chưa ký phiếu đồng ý 肖像権) → dùng ảnh minh họa poster-placeholder.svg ghi 撮影予定. */
(function () {
  var q = location.search;
  try {
    if (/[?&]lab=receptionist\b/.test(q)) sessionStorage.setItem("yume-lab", "receptionist");
    if (/[?&]lab=off\b/.test(q)) sessionStorage.removeItem("yume-lab");
    if (sessionStorage.getItem("yume-lab") !== "receptionist") return;
  } catch (e) { if (!/[?&]lab=receptionist\b/.test(q)) return; }
  document.documentElement.setAttribute("data-lab", "receptionist");   // mascot.js thấy cờ này thì không chạy

  var BASE = document.documentElement.getAttribute("data-base") || "";
  var DIR = BASE + "assets/receptionist/";
  var lang = document.documentElement.lang || "ja";
  var LINE = (window.YUME && window.YUME.links && window.YUME.links.line) || "";
  var T = ({
    ja: { greet: "Yume Beauty Spa & Nailへようこそ。ごゆっくりご覧くださいませ。", menu: "ネイルとフェイシャルのメニューは、こちらからご覧いただけます。",
          book: "ご予約は、こちらのWEB予約からお願いいたします。", contact: "ご不明な点がございましたら、LINEからお気軽にお問い合わせください。",
          bMenu: "メニュー", bBook: "WEB予約", open: "ご案内を開く", close: "閉じる", tag: "ご案内", ph: "スタッフ動画 撮影予定（イメージ）" },
    vi: { greet: "Chào mừng bạn đến Yume Beauty Spa & Nail. Mời bạn thong thả xem.", menu: "Bảng giá nail và chăm sóc da mặt xem ở đây nhé.",
          book: "Đặt lịch online ở nút này nhé.", contact: "Cần hỏi gì, bạn cứ nhắn LINE cho tiệm.",
          bMenu: "Bảng giá", bBook: "Đặt lịch", open: "Mở hướng dẫn", close: "Đóng", tag: "Hỗ trợ", ph: "Video nhân viên – sẽ quay (ảnh minh họa)" },
    en: { greet: "Welcome to Yume Beauty Spa & Nail. Please take your time.", menu: "You can see our nail and facial menu here.",
          book: "Please book online here.", contact: "Any questions? Message us on LINE.",
          bMenu: "Menu", bBook: "Book online", open: "Open guide", close: "Close", tag: "Guide", ph: "Staff video coming soon (illustration)" }
  })[lang];
  if (!T) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  var mobile = window.matchMedia("(max-width: 760px)").matches;
  // Nền trong suốt: Safari / mọi trình duyệt trên iPhone (WebKit) chỉ hiện alpha với HEVC trong .mov;
  // Chrome / Android / Firefox / Edge hiện alpha với VP9 trong .webm (Chrome có đọc HEVC nhưng bỏ alpha → không dùng .mov cho Chrome).
  var ua = navigator.userAgent;
  var webkitOnly = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ||
    (/Safari/.test(ua) && !/Chrome|Chromium|CriOS|FxiOS|Edg|OPR|Android/.test(ua));
  var ext = webkitOnly ? "mov" : "webm";
  var allowVideo = !reduce && !saveData;

  var box = document.createElement("aside");
  box.className = "rcp";
  box.setAttribute("aria-label", T.tag);
  box.innerHTML =
    '<div class="rcp-card" role="dialog" aria-modal="false" aria-label="' + T.tag + '" hidden>' +
      '<button type="button" class="rcp-x" aria-label="' + T.close + '">×</button>' +
      '<div class="rcp-stage">' +
        '<img class="rcp-poster" alt="" src="' + DIR + 'poster-placeholder.svg">' +
        '<video class="rcp-video" muted playsinline preload="none" hidden></video>' +
        '<span class="rcp-ph">' + T.ph + '</span>' +
      '</div>' +
      '<p class="rcp-sub" aria-live="polite"></p>' +
      '<div class="rcp-acts">' +
        '<a class="rcp-btn" href="menu/">' + T.bMenu + '</a>' +
        '<a class="rcp-btn rcp-dark" href="#booking">' + T.bBook + '</a>' +
        (LINE ? '<a class="rcp-btn rcp-line" href="' + LINE + '" target="_blank" rel="noopener">LINE</a>' : '') +
      '</div>' +
    '</div>' +
    '<p class="rcp-hello" hidden></p>' +
    '<button type="button" class="rcp-dot" aria-expanded="false" aria-label="' + T.open + '">' +
      '<img alt="" src="' + DIR + 'poster-placeholder.svg"><span>' + T.tag + '</span>' +
    '</button>';
  document.body.appendChild(box);

  var card = box.querySelector(".rcp-card"), dot = box.querySelector(".rcp-dot"), hello = box.querySelector(".rcp-hello");
  var video = box.querySelector(".rcp-video"), poster = box.querySelector(".rcp-poster"), sub = box.querySelector(".rcp-sub"), ph = box.querySelector(".rcp-ph");
  var current = "greet", hasPoster = false;

  // có ảnh tĩnh thật (poster.webp) thì dùng, không thì giữ ảnh minh họa
  var real = new Image();
  real.onload = function () { hasPoster = true; poster.src = real.src; dot.querySelector("img").src = real.src; ph.hidden = true; };
  real.src = DIR + "poster.webp";

  function play(name) {
    current = name;
    sub.textContent = T[name];
    if (window.YUME_LINKIFY) window.YUME_LINKIFY(sub);
    if (!allowVideo || card.hidden) return;
    var src = DIR + name + "." + ext;
    video.onerror = video.onabort = function () { video.hidden = true; poster.hidden = false; };
    video.oncanplay = function () { poster.hidden = true; video.hidden = false; video.play().catch(function () {}); };
    video.onended = function () { /* giữ khung cuối, không lặp */ };
    video.src = src;
    video.load();
  }
  function open() {
    card.hidden = false; hello.hidden = true;
    dot.setAttribute("aria-expanded", "true");
    play(current);
    box.querySelector(".rcp-x").focus({ preventScroll: true });
  }
  function close() {
    card.hidden = true; video.pause();
    dot.setAttribute("aria-expanded", "false");
    dot.focus({ preventScroll: true });
  }
  dot.addEventListener("click", function () { card.hidden ? open() : close(); });
  box.querySelector(".rcp-x").addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !card.hidden) close(); });

  // chào một lần (chữ, không phát video tự động trên điện thoại)
  setTimeout(function () {
    if (!card.hidden) return;
    hello.textContent = T.greet; hello.hidden = false;
    setTimeout(function () { hello.hidden = true; }, mobile ? 6000 : 9000);
  }, 2500);

  // đổi clip theo mục khách đang xem
  if ("IntersectionObserver" in window) {
    var map = { menu: "menu", booking: "book", access: "contact" };
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var name = map[e.target.id];
        if (!name || name === current) return;
        if (card.hidden) { current = name; box.classList.add("rcp-new"); setTimeout(function () { box.classList.remove("rcp-new"); }, 1600); }
        else play(name);
      });
    }, { rootMargin: "-45% 0px -45% 0px" });   // mục đang nằm giữa màn hình (kể cả mục dài hơn màn hình)
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }
})();
