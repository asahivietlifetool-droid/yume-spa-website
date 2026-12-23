/* Yume – nền chuyển động mềm: đàn bướm nhỏ nhiều màu bay nhẹ (30/11/2026, thay cánh hoa anh đào theo ý giám đốc).
   Mỗi con bướm vỗ cánh kiểu 3D (cánh khép – mở), bay lượn chậm theo đường cong, nhấp nhô.
   Phản ứng với khách: né con trỏ chuột, trôi theo khi cuộn trang, chạm / bấm thì vài con bướm bay ra từ chỗ chạm.
   Màu pastel: hồng, oải hương, xanh trời, xanh bạc hà, cam đào, vàng chanh, vàng kim thương hiệu.
   Không chạy khi khách bật "giảm chuyển động"; dừng khi chuyển tab; điện thoại ít bướm hơn. */
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var cv = document.createElement("canvas");
  var c = cv.getContext && cv.getContext("2d");
  if (!c) return;
  cv.className = "soft-bg";
  cv.setAttribute("aria-hidden", "true");
  document.body.appendChild(cv);

  var mobile = window.matchMedia("(max-width: 760px)").matches;
  var N = mobile ? 7 : 13, MAX_EXTRA = mobile ? 6 : 12;
  var PALETTE = [
    ["#F7A8C4", "#FCD5E3"], ["#C9AEF2", "#E7DAFB"], ["#9CCBF5", "#D3E9FC"], ["#9FE0C9", "#D5F4E9"],
    ["#FFC49B", "#FFE3CC"], ["#F6DD82", "#FBEFC2"], ["#F59AA6", "#FBD0D6"], ["#E2BE62", "#F6E3A8"]
  ];
  var K = mobile ? 2 : 1, odd = false, GUARD = window.YUME_GUARD;   // điện thoại: vẽ 30 hình/giây, mỗi hình đi 2 bước
  var DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  var W = 0, H = 0, mx = -9999, my = -9999, lastScroll = window.scrollY, scrollV = 0, raf = 0;

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    c.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  function make(b, edge) {
    b.z = Math.random();                              // 0 xa – 1 gần
    b.s = 8 + b.z * 9;                                // nửa sải cánh (px)
    b.sp = 0.35 + b.z * 0.45;                         // tốc độ bay
    b.h = rnd(0, Math.PI * 2);                        // hướng bay
    b.turn = 0;
    b.fl = rnd(0, 6.28); b.fs = rnd(0.2, 0.28);       // vỗ cánh
    b.bob = rnd(0, 6.28);
    b.col = PALETTE[Math.floor(Math.random() * PALETTE.length)];
    b.a = 0.55 + b.z * 0.35;
    b.extra = false; b.life = 0; b.v = 1; b.seen = true; b.n = Math.floor(Math.random() * 5);
    if (edge) {                                       // vào lại từ một mép màn hình
      var side = Math.floor(Math.random() * 4);
      b.x = side === 0 ? -20 : side === 1 ? W + 20 : rnd(0, W);
      b.y = side === 2 ? -20 : side === 3 ? H + 20 : rnd(0, H);
      b.h = Math.atan2(H / 2 - b.y + rnd(-200, 200), W / 2 - b.x + rnd(-200, 200));
    } else { b.x = rnd(0, W); b.y = rnd(0, H); }
    return b;
  }

  var flock = [];
  resize();
  for (var i = 0; i < N; i++) flock.push(make({}, false));

  function wing(s, up) {
    c.beginPath();
    if (up) { c.moveTo(0, 0); c.bezierCurveTo(s * 0.35, -s * 1.05, s * 1.15, -s * 0.95, s * 1.0, -s * 0.2); c.bezierCurveTo(s * 0.9, s * 0.1, s * 0.4, s * 0.12, 0, 0); }
    else { c.moveTo(0, 0); c.bezierCurveTo(s * 0.55, s * 0.05, s * 0.85, s * 0.55, s * 0.55, s * 0.8); c.bezierCurveTo(s * 0.3, s * 0.95, s * 0.08, s * 0.5, 0, 0); }
    c.fill();
  }

  function draw(b, x, y) {
    var open = 0.16 + 0.84 * Math.abs(Math.sin(b.fl));   // cánh khép – mở
    var s = b.s;
    c.save();
    c.translate(x, y);
    c.rotate(b.h + Math.PI / 2);
    c.globalAlpha = b.a * b.v;
    for (var side = -1; side <= 1; side += 2) {
      c.save();
      c.scale(side * open, 1);
      c.fillStyle = b.col[0]; wing(s, true); wing(s * 0.95, false);
      c.globalAlpha = b.a * b.v * 0.55; c.fillStyle = b.col[1];
      c.translate(s * 0.15, -s * 0.12); wing(s * 0.55, true);
      c.restore();
      c.globalAlpha = b.a * b.v;
    }
    // thân + râu
    c.fillStyle = "rgba(70,50,45,.75)";
    c.beginPath(); c.ellipse(0, s * 0.05, s * 0.09, s * 0.5, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "rgba(70,50,45,.6)"; c.lineWidth = 0.8;
    c.beginPath(); c.moveTo(0, -s * 0.4); c.quadraticCurveTo(-s * 0.2, -s * 0.8, -s * 0.32, -s * 0.85);
    c.moveTo(0, -s * 0.4); c.quadraticCurveTo(s * 0.2, -s * 0.8, s * 0.32, -s * 0.85); c.stroke();
    c.restore();
  }

  function frame() {
    raf = requestAnimationFrame(frame);
    if (mobile && (odd = !odd)) return;
    c.clearRect(0, 0, W, H);
    var sy = window.scrollY; scrollV += (sy - lastScroll - scrollV) * 0.2; lastScroll = sy;
    for (var i = flock.length - 1; i >= 0; i--) {
      var b = flock[i];
      b.fl += b.fs * K; b.bob += 0.05 * K; b.life += K;
      // lượn: hướng bay đổi chậm và mượt
      b.turn += rnd(-0.012, 0.012); b.turn *= 0.96; b.h += b.turn * K;
      var sp = b.sp;
      // né con trỏ
      var dx = b.x - mx, dy = b.y - my, d2 = dx * dx + dy * dy;
      if (d2 < 16900) {
        var away = Math.atan2(dy, dx), diff = Math.atan2(Math.sin(away - b.h), Math.cos(away - b.h));
        b.h += diff * 0.08; sp *= 2.2;
      }
      if (b.extra && b.life < 40) sp *= 2;
      b.x += Math.cos(b.h) * sp * K;
      b.y += Math.sin(b.h) * sp * K + Math.sin(b.bob) * 0.35 - scrollV * b.z * 0.1;
      if (b.x < -40 || b.x > W + 40 || b.y < -40 || b.y > H + 40) {
        if (b.extra) { flock.splice(i, 1); continue; }
        make(b, true); continue;
      }
      // bay qua giá tiền, nút, lịch đặt hẹn thì mờ dần rồi mất, qua khỏi thì hiện lại (guard.js, 23/12/2026)
      if (GUARD && ++b.n % 5 === 0) b.seen = !GUARD.hit({ left: b.x - b.s, right: b.x + b.s, top: b.y - b.s, bottom: b.y + b.s }, 4);
      b.v += ((b.seen ? 1 : 0) - b.v) * 0.16 * K;
      if (b.v > 0.04) draw(b, b.x, b.y);
    }
  }

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    mx = e.clientX; my = e.clientY;
  }, { passive: true });
  document.addEventListener("mouseleave", function () { mx = my = -9999; });
  window.addEventListener("pointerdown", function (e) {
    var extra = flock.filter(function (b) { return b.extra; }).length;
    for (var k = 0; k < 3 && extra + k < MAX_EXTRA; k++) {
      var b = make({}, false);
      b.extra = true; b.x = e.clientX; b.y = e.clientY;
      b.z = rnd(0.5, 1); b.s = 8 + b.z * 9; b.a = 0.85;
      b.h = rnd(-Math.PI * 0.9, -Math.PI * 0.1);   // bay lên
      flock.push(b);
    }
  }, { passive: true });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
    else if (!raf) { lastScroll = window.scrollY; frame(); }
  });
  frame();
})();
