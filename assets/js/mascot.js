/* Yume – bà chủ đứng tiếp khách ở góc trang (ảnh thật của bà chủ, cắt nền từ ảnh chụp tại quán, không sửa mặt hay dáng).
   Quy tắc (giám đốc 23/12/2026: "cố định xuất hiện nhưng đừng để vướng các mục khác", "thay đổi theo khung màn hình mà khách lướt"):
   - Luôn đứng một chỗ, không ẩn hiện. Lời nói nằm trên thanh riêng sát mép dưới (điện thoại: ngay trên các nút dưới cùng),
     trang chừa sẵn chỗ cho thanh này nên không đè lên giá, nút hay lịch. Màn hình rộng (từ 1500px): bong bóng ở lề phải.
   - Lời nói đổi theo mục đang ở giữa màn hình (SAY bên dưới), bấm vào lời nói thì tới đúng chỗ đang mời.
   - Bấm vào bà chủ: thu gọn / mở lại lời nói (nhớ trong phiên). Giảm chuyển động: đổi chữ ngay, không hiệu ứng.
   Bố cục: assets/css/style.css, phần "Bà chủ tiếp khách". */
(function () {
  var root = document.documentElement;
  if (root.getAttribute("data-lab") === "receptionist") return;   // đang xem bản thử lễ tân video
  var BASE = root.getAttribute("data-base") || "", lang = root.lang || "ja";
  var LINE = (window.YUME && window.YUME.links && window.YUME.links.line && !/XXXX/.test(window.YUME.links.line)) ? window.YUME.links.line : "";
  var GO = { menu: "menu/", book: "#booking", line: LINE || "#booking", map: "#access", tel: "tel:+817028136693" };

  // mục trên trang → [lời nói, chỗ đi tới, chữ trên nút]
  var PARTS = [[".hero", "hi"], [".main-menu, #main-menu", "main"], ["#model", "model"], [".points", "points"], ["#designs", "designs"], ["#facial", "facial"],
    ["#concept", "concept"], ["#menu", "menu"], ["#gallery", "gallery"], ["#flow", "flow"], ["#opening", "opening"], [".cta-band", "cta"],
    ["#booking", "booking"], ["#access", "access"], ["#faq", "faq"], [".foot", "foot"]];
  var SAY = ({
    ja: {
      hi: ["いらっしゃいませ。ネイルもお肌も、どうぞごゆっくりご覧くださいね。", "menu", "メニュー"],
      main: ["気になるほうを押してみてください。料金とお時間がすぐに分かります。", "menu", "料金を見る"],
      model: ["お時間にゆとりのある方へ、モデル価格をご用意しました。2月18日までです。", "book", "WEB予約"],
      points: ["駅から歩いて1分、受付は20:30まで。お仕事帰りにもお立ち寄りください。", "map", "地図"],
      designs: ["お好きなデザインはありましたか。写真を押すと、料金が見られますよ。", "menu", "料金を見る"],
      facial: ["いちばん気になるところを選んでみてください。合うコースをご案内します。", "line", "LINEで相談"],
      concept: ["器具はお客様ごとに消毒しています。どうぞ安心してお過ごしください。", "book", "WEB予約"],
      menu: ["迷ったら、ご予算だけ教えてください。一緒にメニューをお選びします。", "line", "LINEで相談"],
      gallery: ["お店の中はこんな雰囲気です。ベッドはカーテンで仕切っています。", "book", "WEB予約"],
      flow: ["はじめてのご来店も、この流れのとおりです。分からないことは何でもどうぞ。", "book", "WEB予約"],
      opening: ["はじめての方の特別価格です。1月25日まで、この機会にぜひどうぞ。", "menu", "価格を見る"],
      cta: ["空いているお時間は、いつでもこちらで確認できます。", "book", "WEB予約"],
      booking: ["メニューとお時間を選ぶだけです。迷ったら、LINEでどうぞ。", "line", "LINEで相談"],
      access: ["東口から1分、1階のお店です。道に迷ったら、お電話くださいね。", "tel", "電話する"],
      faq: ["ほかにも気になることがあれば、LINEでお気軽に聞いてくださいね。", "line", "LINEで相談"],
      foot: ["最後までご覧いただき、ありがとうございます。お店でお待ちしております。", "book", "WEB予約"],
      open: "ご案内を開く", close: "ご案内をたたむ", name: "Yume オーナーのご案内"
    },
    vi: {
      hi: ["Chào bạn, mời vào! Làm móng hay chăm da, bạn cứ xem thong thả nhé.", "menu", "Bảng giá"],
      main: ["Bạn thích phần nào thì bấm vào phần đó, có giá và thời gian ngay.", "menu", "Xem giá"],
      model: ["Bạn nào rảnh thời gian thì làm mẫu, giá riêng tới hết 18/2.", "book", "Đặt lịch"],
      points: ["Ra ga đi bộ 1 phút, nhận khách tới 20:30. Tan làm ghé vẫn kịp nha.", "map", "Bản đồ"],
      designs: ["Có mẫu nào ưng chưa bạn? Bấm vào ảnh là xem được giá.", "menu", "Xem giá"],
      facial: ["Bạn đang lo nhất chỗ nào? Chọn thử, mình chỉ gói hợp cho.", "line", "Hỏi LINE"],
      concept: ["Dụng cụ khử trùng riêng cho từng khách, bạn cứ yên tâm nằm nghỉ.", "book", "Đặt lịch"],
      menu: ["Chưa biết chọn gì? Nhắn số tiền bạn định làm, mình chọn cùng.", "line", "Hỏi LINE"],
      gallery: ["Trong tiệm là như vậy đó. Mỗi giường đều có rèm che.", "book", "Đặt lịch"],
      flow: ["Lần đầu tới cũng chỉ mấy bước này thôi. Chưa rõ gì cứ hỏi mình nhé.", "book", "Đặt lịch"],
      opening: ["Khách mới có giá riêng tới hết 25/1. Bạn ghé thử một lần nha.", "menu", "Xem giá"],
      cta: ["Giờ nào còn trống, bạn xem được ở đây bất cứ lúc nào.", "book", "Đặt lịch"],
      booking: ["Chọn món, chọn giờ là xong. Phân vân thì nhắn LINE cho mình nhé.", "line", "Hỏi LINE"],
      access: ["Ra cửa Đông đi 1 phút, tiệm ở tầng 1. Lạc đường cứ gọi mình nha.", "tel", "Gọi tiệm"],
      faq: ["Còn điều gì chưa rõ, bạn cứ nhắn LINE hỏi mình nhé.", "line", "Hỏi LINE"],
      foot: ["Cảm ơn bạn đã xem tới đây. Hẹn gặp bạn ở tiệm nha!", "book", "Đặt lịch"],
      open: "Mở lời nhắn", close: "Thu gọn lời nhắn", name: "Lời mời của chủ tiệm Yume"
    },
    en: {
      hi: ["Welcome in! Nails or skin, take your time and look around.", "menu", "Menu"],
      main: ["Tap whichever you like. You'll see the price and time right away.", "menu", "See prices"],
      model: ["Have some extra time? Nail models get a special price until Feb 18.", "book", "Book"],
      points: ["One minute from the station, last entry 20:30. Drop by after work.", "map", "Map"],
      designs: ["See one you like? Tap the photo to check the price.", "menu", "See prices"],
      facial: ["What bothers you most? Pick one and I'll point you to a course.", "line", "Ask on LINE"],
      concept: ["Tools are disinfected for every guest, so please relax.", "book", "Book"],
      menu: ["Not sure? Tell me your budget and we'll pick together.", "line", "Ask on LINE"],
      gallery: ["This is what it looks like inside. Every bed has its own curtain.", "book", "Book"],
      flow: ["First visit? It's just these steps. Ask me anything on the day.", "book", "Book"],
      opening: ["Special prices for first-time guests until January 25. Come and try.", "menu", "See prices"],
      cta: ["You can check open times here whenever you like.", "book", "Book"],
      booking: ["Pick a menu and a time, that's all. Can't decide? Ask me on LINE.", "line", "Ask on LINE"],
      access: ["One minute from the East Exit, ground floor. Lost? Just call me.", "tel", "Call"],
      faq: ["Anything else on your mind? Message me on LINE.", "line", "Ask on LINE"],
      foot: ["Thank you for looking around. I hope to see you at the salon.", "book", "Book"],
      open: "Open message", close: "Hide message", name: "A word from the owner of Yume"
    }
  })[lang];
  if (!SAY) return;

  var box = document.createElement("aside");
  box.className = "mascot";
  box.setAttribute("aria-label", SAY.name);
  box.innerHTML =
    '<a class="m-bar" href="#booking"><span class="m-say"></span><b class="m-go"></b></a>' +
    '<button type="button" class="m-girl"><img class="m-photo" src="' + BASE + 'assets/img/photos/yume-okami-half-360.webp" width="360" height="511" alt="" decoding="async" fetchpriority="low"></button>';
  document.body.appendChild(box);
  root.classList.add("has-host");
  var bar = box.querySelector(".m-bar"), say = box.querySelector(".m-say"), go = box.querySelector(".m-go"), girl = box.querySelector(".m-girl");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var parts = PARTS.map(function (p) { return { el: document.querySelector(p[0]), key: p[1] }; }).filter(function (p) { return p.el; });
  var now = "", timer = 0, tick = 0;

  // mục đang nằm ở giữa màn hình
  function current() {
    var line = window.innerHeight * 0.55, key = "hi";
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) return "foot";
    parts.forEach(function (p) { var r = p.el.getBoundingClientRect(); if (r.height > 0 && r.top <= line) key = p.key; });
    return key;
  }
  function fill(key) {
    var s = SAY[key]; now = key;
    say.textContent = s[0]; go.textContent = s[2];
    bar.href = GO[s[1]];
    bar.classList.toggle("is-line", s[1] === "line" && !!LINE);
    if (s[1] === "line" && LINE) { bar.target = "_blank"; bar.rel = "noopener"; } else { bar.removeAttribute("target"); bar.removeAttribute("rel"); }
  }
  function change(key) {
    if (reduce || root.classList.contains("host-mini")) { fill(key); return; }
    bar.classList.add("is-off");
    setTimeout(function () { fill(key); bar.classList.remove("is-off"); }, 180);
  }
  // chỉ đổi lời khi khách đã ở mục mới một chút, tránh nhấp nháy lúc cuộn nhanh
  function look() {
    tick = 0; var key = current();
    clearTimeout(timer);
    if (key !== now) timer = setTimeout(function () { var k = current(); if (k !== now) change(k); }, 260);
  }
  function ask() { if (!tick) tick = requestAnimationFrame(look); }

  function mini(on) {
    root.classList.toggle("host-mini", on);
    girl.setAttribute("aria-expanded", on ? "false" : "true");
    girl.setAttribute("aria-label", on ? SAY.open : SAY.close);
  }
  var small = false;
  try { small = sessionStorage.getItem("yume-guide") === "closed"; } catch (e) {}
  mini(small);
  girl.addEventListener("click", function () {
    small = !small; mini(small);
    try { if (small) sessionStorage.setItem("yume-guide", "closed"); else sessionStorage.removeItem("yume-guide"); } catch (e) {}
    if (reduce) return;
    box.classList.remove("m-wave"); void box.offsetWidth; box.classList.add("m-wave");
    var r = girl.getBoundingClientRect();
    if (!small && window.YUME_SPRINKLE) window.YUME_SPRINKLE(r.left + r.width * 0.3, r.top + r.height * 0.3, 10);
  });

  fill(current());
  window.addEventListener("scroll", ask, { passive: true });
  window.addEventListener("resize", ask);
  window.addEventListener("load", ask);
})();
