/* Yume – nền chuyển động mềm: đàn bướm nhỏ nhiều màu bay nhẹ (30/11/2026, thay cánh hoa anh đào theo ý giám đốc).
   Mỗi con bướm vỗ cánh kiểu 3D (cánh khép – mở), bay lượn chậm theo đường cong, nhấp nhô.
   Phản ứng với khách: né con trỏ chuột, chạm / bấm thì vài con bướm bay ra từ chỗ chạm.
   Màu pastel: hồng, oải hương, xanh trời, xanh bạc hà, cam đào, vàng chanh, vàng kim thương hiệu.
   Không chạy khi khách bật "giảm chuyển động"; ẩn khi mở bảng menu; điện thoại ít bướm hơn.
   23/12/2026 (giám đốc: bướm dính lại thành vệt dài, trang lag): bản trước vẽ cả đàn trên một canvas phủ kín màn hình; card đồ họa
   khởi động lại là canvas mất tỉ lệ, lệnh xóa không phủ hết nên hình cũ đọng lại. Nay KHÔNG dùng canvas: mỗi con là hình SVG nhỏ,
   đường bay tính sẵn từng đoạn rồi giao cho trình duyệt chạy (Web Animations, chỉ transform / opacity) – trang bận tải vẫn mượt.
   Chỉ bắt đầu khi trang đã tải xong; máy chạy chậm thì bớt một nửa đàn, vẫn chậm thì cho nghỉ hẳn. */
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !document.body.animate) return;
  var box = document.createElement("div");
  box.className = "soft-bg";
  box.setAttribute("aria-hidden", "true");

  var root = document.documentElement, GUARD = window.YUME_GUARD;
  var mobile = window.matchMedia("(max-width: 760px)").matches;
  var N = mobile ? 7 : 13, MAX_EXTRA = mobile ? 6 : 12;
  var STEP = 0.25, LEG = 12;                          // mốc đường bay (giây), độ dài một đoạn (giây)
  var PALETTE = [
    ["#F7A8C4", "#FCD5E3"], ["#C9AEF2", "#E7DAFB"], ["#9CCBF5", "#D3E9FC"], ["#9FE0C9", "#D5F4E9"],
    ["#FFC49B", "#FFE3CC"], ["#F6DD82", "#FBEFC2"], ["#F59AA6", "#FBD0D6"], ["#E2BE62", "#F6E3A8"]
  ];
  function svg(view, inner) { return "url(\"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + view + '">' + inner + "</svg>") + "\")"; }
  var WING = PALETTE.map(function (p) {
    return svg("0 -100 120 200", '<g fill="' + p[0] + '"><path d="M0 0C35-105 115-95 100-20 90 10 40 12 0 0z"/><path d="M0 0C52 5 81 52 52 76 28 90 8 47 0 0z"/></g>' +
      '<path fill="' + p[1] + '" fill-opacity=".6" d="M15-12C34-70 78-64 70-23 64-6 37-5 15-12z"/>');
  });
  var BODY = svg("-40 -100 80 200", '<ellipse cy="5" rx="9" ry="50" fill="#46322d" fill-opacity=".75"/><path d="M0-40Q-20-80-32-85M0-40Q20-80 32-85" fill="none" stroke="#46322d" stroke-opacity=".6" stroke-width="6"/>');

  var W = window.innerWidth, H = window.innerHeight, mx = -9999, my = -9999, level = 0, started = false, flock = [];
  function rnd(a, b) { return a + Math.random() * (b - a); }

  function el(tag, cls, parent) { var e = document.createElement(tag); e.className = cls; parent.appendChild(e); return e; }
  function dress(b) {                                 // cỡ, màu, nhịp vỗ cánh
    if (!b.el) { b.el = el("i", "bf", box); b.w1 = el("b", "bf-w bf-l", b.el); b.w2 = el("b", "bf-w", b.el); el("b", "bf-b", b.el).style.backgroundImage = BODY; }
    var flap = Math.round(rnd(190, 260)) + "ms", late = "-" + Math.round(rnd(0, 260)) + "ms";
    [b.w1, b.w2].forEach(function (w) { w.style.backgroundImage = WING[b.col]; w.style.animationDuration = flap; w.style.animationDelay = late; });
    b.el.style.fontSize = b.s.toFixed(1) + "px";      // CSS tính theo em: 1em = nửa sải cánh
  }
  function make(b, edge) {
    b.z = Math.random();                              // 0 xa – 1 gần
    b.s = 8 + b.z * 9;                                // nửa sải cánh (px)
    b.sp = 21 + b.z * 27;                             // tốc độ bay (px/giây)
    b.h = rnd(0, Math.PI * 2); b.turn = 0; b.bob = rnd(0, 6.28);
    b.col = Math.floor(Math.random() * PALETTE.length);
    b.a = 0.55 + b.z * 0.35; b.fled = 0; b.shown = null;
    if (edge) {                                       // vào lại từ một mép màn hình
      var side = Math.floor(Math.random() * 4);
      b.x = side === 0 ? -20 : side === 1 ? W + 20 : rnd(0, W);
      b.y = side === 2 ? -20 : side === 3 ? H + 20 : rnd(0, H);
      b.h = Math.atan2(H / 2 - b.y + rnd(-200, 200), W / 2 - b.x + rnd(-200, 200));
    } else { b.x = rnd(0, W); b.y = rnd(0, H); }
    return b;
  }

  // tính sẵn một đoạn đường bay từ chỗ đang đứng: hướng bay đổi chậm, nhấp nhô; ra khỏi màn hình thì dừng đoạn
  function plan(b, rush) {
    var pts = [[b.x, b.y, b.h]], keys, i, out = false;
    for (i = 1; i <= LEG / STEP && !out; i++) {
      b.turn = b.turn * 0.55 + rnd(-0.32, 0.32); b.h += b.turn * STEP * 2; b.bob += 3 * STEP;
      var sp = b.sp * (rush && i * STEP < rush ? 2.2 : 1) * STEP;
      b.x += Math.cos(b.h) * sp; b.y += Math.sin(b.h) * sp + Math.sin(b.bob) * 4;
      pts.push([b.x, b.y, b.h]);
      out = b.x < -40 || b.x > W + 40 || b.y < -40 || b.y > H + 40;
    }
    keys = pts.map(function (p) { return { transform: "translate3d(" + p[0].toFixed(1) + "px," + p[1].toFixed(1) + "px,0) rotate(" + (p[2] + Math.PI / 2).toFixed(3) + "rad)" }; });
    var old = b.fly, now = b.el.animate(keys, { duration: (pts.length - 1) * STEP * 1000, fill: "forwards" });
    b.pts = pts; b.fly = now;
    if (old) { old.onfinish = null; old.cancel(); }
    now.onfinish = function () {
      if (!out) return plan(b);
      if (b.extra) return drop(b);
      show(b, false); make(b, true); dress(b); plan(b);
    };
  }
  function at(b, ahead) {                             // vị trí đang bay (không phải hỏi trình duyệt)
    var t = ((b.fly.currentTime || 0) / 1000 + ahead) / STEP, i = Math.min(Math.floor(t), b.pts.length - 2), f = Math.min(t - i, 1), p = b.pts[i], q = b.pts[i + 1];
    return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, p[2]];
  }
  function show(b, on) { if (b.shown !== on) { b.shown = on; b.el.style.opacity = on ? b.a.toFixed(2) : "0"; } }
  function drop(b) { var i = flock.indexOf(b); if (i >= 0) flock.splice(i, 1); b.fly.onfinish = null; b.fly.cancel(); b.el.remove(); }

  // 5 lần / giây: bay qua giá tiền, nút, lịch đặt hẹn thì mờ đi, qua khỏi thì hiện lại (guard.js); gần con trỏ thì bay né
  function look() {
    if (document.hidden || root.classList.contains("ms-open")) return;
    for (var i = flock.length - 1; i >= 0; i--) {
      var b = flock[i], p = at(b, 0.2);
      show(b, !(GUARD && GUARD.hit({ left: p[0] - b.s, right: p[0] + b.s, top: p[1] - b.s, bottom: p[1] + b.s }, 8)));
      var dx = p[0] - mx, dy = p[1] - my;
      if (dx * dx + dy * dy < 16900 && Date.now() - b.fled > 1200) {
        var c = at(b, 0), away = Math.atan2(dy, dx), diff = Math.atan2(Math.sin(away - c[2]), Math.cos(away - c[2]));
        b.fled = Date.now(); b.x = c[0]; b.y = c[1]; b.h = c[2] + diff * 0.8; b.turn = 0; plan(b, 1);
      }
    }
  }

  // máy chạy không kịp (dưới 24 hình / giây): bớt nửa đàn, lần nữa thì cho nghỉ hẳn để nhường trang
  function pace() {
    if (document.hidden || level > 1) return;
    var n = 0, t0 = 0;
    requestAnimationFrame(function k(t) {
      if (!t0) t0 = t; else n++;
      if (t - t0 < 1500) return requestAnimationFrame(k);
      if (document.hidden || t - t0 > 4000 || n / (t - t0) * 1000 >= 24) return;
      if (++level === 1) flock.slice(Math.ceil(N / 2)).forEach(drop);
      else { clearInterval(timer); clearInterval(check); flock.slice().forEach(drop); box.remove(); }
      if (level === 1) setTimeout(pace, 3000);
    });
  }

  var timer = 0, check = 0;
  function add(b) { flock.push(b); dress(b); plan(b, b.extra ? 0.7 : 0); }
  function start() {
    if (started) return;
    started = true; W = window.innerWidth; H = window.innerHeight;
    document.body.appendChild(box);
    for (var i = 0; i < N; i++) add(make({}, false));
    timer = setInterval(look, 200);
    check = setInterval(pace, 8000); setTimeout(pace, 2500);
  }

  window.addEventListener("resize", function () { W = window.innerWidth; H = window.innerHeight; });
  window.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse") { mx = e.clientX; my = e.clientY; } }, { passive: true });
  document.addEventListener("mouseleave", function () { mx = my = -9999; });
  window.addEventListener("pointerdown", function (e) {
    if (!started || level || root.classList.contains("ms-open")) return;
    var extra = flock.filter(function (b) { return b.extra; }).length;
    for (var k = 0; k < 3 && extra + k < MAX_EXTRA; k++) {
      var b = make({}, false);
      b.extra = true; b.x = e.clientX; b.y = e.clientY; b.z = rnd(0.5, 1); b.s = 8 + b.z * 9; b.a = 0.85; b.fled = Date.now();
      b.h = rnd(-Math.PI * 0.9, -Math.PI * 0.1);      // bay lên
      add(b); show(b, true);
    }
  }, { passive: true });
  // trang tải xong mới thả bướm; mạng chậm thì ảnh và chữ được ưu tiên
  if (document.readyState === "complete") setTimeout(start, 600);
  else window.addEventListener("load", function () { setTimeout(start, 600); });
})();
