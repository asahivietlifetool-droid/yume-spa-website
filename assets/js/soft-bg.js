/* Yume – nền chuyển động mềm (30/11/2026): cánh hoa anh đào bay chậm, lật nhẹ kiểu 3D.
   Phản ứng với khách: né con trỏ chuột, trôi theo khi cuộn trang, chạm/bấm thì rơi thêm vài cánh.
   Màu: hồng anh đào nhạt, hồng be, vàng nhạt thương hiệu – trong suốt, không che chữ.
   Không chạy khi khách bật "giảm chuyển động"; dừng khi chuyển tab; điện thoại ít cánh hơn. */
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var cv = document.createElement("canvas");
  var c = cv.getContext && cv.getContext("2d");
  if (!c) return;
  cv.className = "soft-bg";
  cv.setAttribute("aria-hidden", "true");
  document.body.appendChild(cv);

  var mobile = window.matchMedia("(max-width: 760px)").matches;
  var N = mobile ? 11 : 20, MAX_EXTRA = mobile ? 14 : 28;
  var COLORS = ["#EDC6C6", "#F2D5CD", "#E8CFC2", "#E7D08A"];
  var DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  var W = 0, H = 0, mx = -9999, my = -9999, tx = 0, ty = 0, px = 0, py = 0;
  var lastScroll = window.scrollY, scrollV = 0, raf = 0;

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    c.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  function make(p, fromTop) {
    p.z = Math.random();                         // 0 = xa, 1 = gần
    p.s = 7 + p.z * 11;
    p.x = Math.random() * W;
    p.y = fromTop ? -20 - Math.random() * 60 : Math.random() * H;
    p.vy = 0.16 + p.z * 0.3; p.vx = rnd(-0.05, 0.08);
    p.sw = Math.random() * 6.28; p.sws = rnd(0.006, 0.016); p.swa = 0.25 + p.z * 0.45;
    p.rot = Math.random() * 6.28; p.vr = rnd(-0.008, 0.008);
    p.fl = Math.random() * 6.28; p.vf = rnd(0.012, 0.03);
    p.a = 0.26 + p.z * 0.3; p.col = COLORS[Math.floor(Math.random() * COLORS.length)];
    p.dx = 0; p.dy = 0; p.extra = false;
    return p;
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  var petals = [];
  resize();
  for (var i = 0; i < N; i++) petals.push(make({}, false));

  function petal(p, x, y) {
    var s = p.s, flip = Math.cos(p.fl);
    c.save();
    c.translate(x, y); c.rotate(p.rot);
    c.scale(0.18 + 0.82 * Math.abs(flip), 0.85 + 0.15 * Math.sin(p.fl * 0.7));   // lật 3D
    c.globalAlpha = p.a * (0.7 + 0.3 * Math.abs(flip));
    c.fillStyle = p.col;
    c.beginPath();
    c.moveTo(0, s * 0.55);
    c.bezierCurveTo(-s * 0.58, s * 0.18, -s * 0.46, -s * 0.46, -s * 0.13, -s * 0.55);
    c.lineTo(0, -s * 0.38);                       // khía hình chữ V của cánh hoa anh đào
    c.lineTo(s * 0.13, -s * 0.55);
    c.bezierCurveTo(s * 0.46, -s * 0.46, s * 0.58, s * 0.18, 0, s * 0.55);
    c.fill();
    c.restore();
  }

  function frame() {
    raf = requestAnimationFrame(frame);
    c.clearRect(0, 0, W, H);
    px += (tx - px) * 0.04; py += (ty - py) * 0.04;
    var sy = window.scrollY; scrollV += (sy - lastScroll - scrollV) * 0.2; lastScroll = sy;
    for (var i = petals.length - 1; i >= 0; i--) {
      var p = petals[i];
      p.sw += p.sws; p.fl += p.vf; p.rot += p.vr;
      p.x += p.vx + Math.sin(p.sw) * p.swa * 0.6;
      p.y += p.vy - scrollV * p.z * 0.12;          // cuộn trang → cánh hoa trôi theo, gần thì trôi nhiều
      var dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
      if (d2 < 12100) { var d = Math.sqrt(d2) || 1, f = (1 - d / 110) * 1.5; p.dx += dx / d * f; p.dy += dy / d * f; }
      p.dx *= 0.94; p.dy *= 0.94;
      var x = p.x + p.dx + px * p.z * 18, y = p.y + p.dy + py * p.z * 12;
      if (y > H + 30 || y < -120 || x < -60 || x > W + 60) {
        if (p.extra) { petals.splice(i, 1); continue; }
        var up = y < -120;
        make(p, true);
        if (up) p.y = H + 20;                       // cuộn nhanh xuống làm cánh hoa bay lên khỏi màn hình: vào lại từ dưới
        continue;
      }
      petal(p, x, y);
    }
  }

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    mx = e.clientX; my = e.clientY;
    tx = e.clientX / W - 0.5; ty = e.clientY / H - 0.5;
  }, { passive: true });
  document.addEventListener("mouseleave", function () { mx = my = -9999; });
  window.addEventListener("pointerdown", function (e) {
    var extra = petals.filter(function (p) { return p.extra; }).length;
    for (var k = 0; k < 4 && extra + k < MAX_EXTRA; k++) {
      var p = make({}, false);
      p.extra = true; p.x = e.clientX; p.y = e.clientY - 4;
      p.z = rnd(0.5, 1); p.s = 7 + p.z * 11; p.a = 0.4;
      var ang = rnd(-Math.PI, 0), sp = rnd(1.5, 3.2);
      p.dx = Math.cos(ang) * sp * 6; p.dy = Math.sin(ang) * sp * 5;
      petals.push(p);
    }
  }, { passive: true });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
    else if (!raf) { lastScroll = window.scrollY; frame(); }
  });
  frame();
})();
