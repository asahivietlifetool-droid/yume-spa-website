/* Yume – nhạc nền nhẹ nhàng mà vui tươi (bản 2, 30/11/2026, theo ý giám đốc: "nhẹ nhàng mà vẫn vui tươi, sảng khoái, hưng phấn
   ngay cả khi tâm trạng không tốt").
   Nhạc do trình duyệt tự sinh bằng Web Audio: không có tệp nhạc, không vướng bản quyền, không tốn dung lượng tải.
   - Fa trưởng, 100 BPM. Vòng hợp âm 王道進行 (IV–V–iii–vi, vòng "vui mà hơi bồi hồi" quen thuộc của J-pop)
     xen I–iii–IV–V cho sáng sủa.
   - Nhạc cụ: kalimba/marimba (giai điệu), piano điện gõ phách lệch (nảy, vui), bass tròn, kick + búng tay + shaker rất nhẹ,
     thỉnh thoảng chuông glockenspiel lấp lánh.
   - Trình duyệt không cho tự phát âm thanh khi vừa mở trang → nhạc lên dần (4 giây, âm lượng nhỏ)
     ngay lần chạm / bấm / gõ phím đầu tiên của khách.
   - Nút BGM ở góc dưới để tắt / bật; trang nhớ lựa chọn (localStorage "yume-bgm"). Tự tạm dừng khi khách chuyển tab.
   Muốn thay bằng bản nhạc thu sẵn (có giấy phép): đổi phần "máy phát" bên dưới thành thẻ <audio>, giữ nguyên nút. */
(function () {
  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;

  var KEY = "yume-bgm";
  var VOL = 0.13;                 // âm lượng tổng – nhỏ, nền
  var lang = document.documentElement.lang || "ja";
  var L = ({
    ja: { on: "BGMを停止", off: "BGMを再生", tag: "BGM" },
    vi: { on: "Tắt nhạc nền", off: "Bật nhạc nền", tag: "Nhạc" },
    en: { on: "Turn music off", off: "Play music", tag: "Music" }
  })[lang] || { on: "BGMを停止", off: "BGMを再生", tag: "BGM" };

  function pref() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  /* ---------- nút BGM ---------- */
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "bgm-btn";
  btn.innerHTML = '<span class="bgm-eq" aria-hidden="true"><i></i><i></i><i></i></span><span class="bgm-tag">' + L.tag + "</span>";
  document.body.appendChild(btn);

  var playing = false;
  function ui() {
    btn.classList.toggle("is-on", playing);
    btn.setAttribute("aria-pressed", playing ? "true" : "false");
    btn.setAttribute("aria-label", playing ? L.on : L.off);
    btn.title = playing ? L.on : L.off;
  }
  ui();

  /* ---------- máy phát ---------- */
  var ctx, master, bus, noiseBuf, timer = null, nextT = 0, step = 0, stopTimer = null;
  var BPM = 100, EIGHTH = 60 / BPM / 2;
  // hợp âm: [bass, ...bè piano]
  var Bb = [46, 57, 62, 65], C7 = [48, 58, 64, 67], Am = [45, 60, 64, 67], Dm = [50, 60, 65, 69], F = [41, 57, 60, 64];
  var PROG = [Bb, C7, Am, Dm, Bb, C7, Am, Dm, F, Am, Bb, C7, F, Am, Bb, C7];   // 16 ô nhịp ≈ 38 giây
  var MEL = [65, 67, 69, 72, 74, 77, 79, 81, 84, 86];                            // ngũ cung Fa trưởng (F G A C D), Fa4 → Rê6
  var RHY = [
    [0, 2, 3, 5, 8, 10, 11, 13],
    [0, 1, 3, 4, 6, 8, 11, 12],
    [0, 3, 5, 6, 8, 9, 11, 14],
    [0, 2, 4, 5, 7, 8, 10, 12, 13]
  ];
  var phrase = null;

  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function nearest(m) { var best = 0, d = 99; MEL.forEach(function (n, i) { var x = Math.abs(n - m); if (x < d) { d = x; best = i; } }); return best; }

  function build() {
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0;
    var comp = ctx.createDynamicsCompressor(); comp.threshold.value = -22; comp.ratio.value = 3;
    master.connect(comp); comp.connect(ctx.destination);
    bus = ctx.createGain();
    var soft = ctx.createBiquadFilter(); soft.type = "lowpass"; soft.frequency.value = 7500;
    bus.connect(soft); soft.connect(master);
    // vang ngắn, sáng
    var rev = ctx.createConvolver(), len = Math.floor(ctx.sampleRate * 1.8), ib = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var ch = 0; ch < 2; ch++) { var d = ib.getChannelData(ch); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
    rev.buffer = ib;
    var rg = ctx.createGain(); rg.gain.value = 0.22;
    var rt = ctx.createBiquadFilter(); rt.type = "lowpass"; rt.frequency.value = 4000;
    bus.connect(rev); rev.connect(rt); rt.connect(rg); rg.connect(master);
    noiseBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.25), ctx.sampleRate);
    var nd = noiseBuf.getChannelData(0); for (var j = 0; j < nd.length; j++) nd[j] = Math.random() * 2 - 1;
  }

  function out(node, pan) {
    if (ctx.createStereoPanner) { var p = ctx.createStereoPanner(); p.pan.value = pan || 0; node.connect(p); p.connect(bus); }
    else node.connect(bus);
  }
  function env(g, t, a, peak, d) {
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  }

  // kalimba / marimba: giai điệu
  function kalimba(t, m, vel, pan) {
    var f = mtof(m);
    var o1 = ctx.createOscillator(); o1.type = "sine"; o1.frequency.value = f;
    var o2 = ctx.createOscillator(); o2.type = "sine"; o2.frequency.value = f * 4.0;
    var o3 = ctx.createOscillator(); o3.type = "triangle"; o3.frequency.value = f * 2;
    var g1 = ctx.createGain(), g2 = ctx.createGain(), g3 = ctx.createGain();
    env(g1, t, 0.004, vel, 0.9); env(g2, t, 0.002, vel * 0.25, 0.08); env(g3, t, 0.003, vel * 0.18, 0.3);
    o1.connect(g1); o2.connect(g2); o3.connect(g3); out(g1, pan); out(g2, pan); out(g3, pan);
    [o1, o2, o3].forEach(function (o) { o.start(t); o.stop(t + 1); });
  }
  // piano điện: gõ phách lệch, ngắn – tạo độ nảy vui
  function ep(t, notes, vel, len) {
    notes.forEach(function (m, i) {
      var f = mtof(m);
      var o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f;
      var o2 = ctx.createOscillator(); o2.type = "sine"; o2.frequency.value = f * 2.001;
      var g = ctx.createGain(), g2 = ctx.createGain(); g2.gain.value = 0.22;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.008);
      g.gain.exponentialRampToValueAtTime(vel * 0.4, t + len * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + len + 0.25);
      o.connect(g); o2.connect(g2); g2.connect(g); out(g, i % 2 ? 0.25 : -0.25);
      o.start(t); o2.start(t); o.stop(t + len + 0.3); o2.stop(t + len + 0.3);
    });
  }
  // nền hợp âm rất nhẹ cho ấm
  function pad(t, notes, len) {
    notes.forEach(function (m) {
      var o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = mtof(m); o.detune.value = rnd(-5, 5);
      var fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = 1100;
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.012, t + 0.4);
      g.gain.setValueAtTime(0.012, t + len - 0.2); g.gain.linearRampToValueAtTime(0.0001, t + len + 0.3);
      o.connect(fl); fl.connect(g); out(g, 0); o.start(t); o.stop(t + len + 0.35);
    });
  }
  function bass(t, m, len, vel) {
    var o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = mtof(m);
    var o2 = ctx.createOscillator(); o2.type = "sine"; o2.frequency.value = mtof(m) * 2;
    var g = ctx.createGain(), g2 = ctx.createGain(); g2.gain.value = 0.35;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g); o2.connect(g2); g2.connect(g); out(g, 0); o.start(t); o2.start(t); o.stop(t + len + 0.05); o2.stop(t + len + 0.05);
  }
  function kick(t) {
    var o = ctx.createOscillator(); o.type = "sine";
    o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.12);
    var g = ctx.createGain(); env(g, t, 0.003, 0.32, 0.22);
    o.connect(g); out(g, 0); o.start(t); o.stop(t + 0.25);
  }
  function noise(t, type, freq, q, vel, dur, pan) {
    var s = ctx.createBufferSource(); s.buffer = noiseBuf;
    var f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    var g = ctx.createGain(); env(g, t, 0.002, vel, dur);
    s.connect(f); f.connect(g); out(g, pan); s.start(t); s.stop(t + dur + 0.02);
  }
  function glock(t, m, vel) {
    var f = mtof(m);
    var o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f;
    var o2 = ctx.createOscillator(); o2.type = "sine"; o2.frequency.value = f * 2.76;
    var g = ctx.createGain(), g2 = ctx.createGain();
    env(g, t, 0.002, vel, 1.6); env(g2, t, 0.002, vel * 0.3, 0.4);
    o.connect(g); o2.connect(g2); out(g, 0.35); out(g2, 0.35); o.start(t); o2.start(t); o.stop(t + 1.7); o2.stop(t + 0.5);
  }

  // câu giai điệu 2 ô nhịp; 50% nhắc lại nhịp + đường nét câu trước (nghe có chủ đề, dễ nhớ)
  function newPhrase(chord) {
    var top = nearest(chord[chord.length - 1] + 12);
    if (phrase && Math.random() < 0.5) {
      var sh = top - phrase.notes[0];
      phrase = { rhy: phrase.rhy, notes: phrase.notes.map(function (n, i) { var v = n + sh + (i >= phrase.notes.length - 2 ? pick([-1, 0, 1]) : 0); return Math.max(0, Math.min(MEL.length - 1, v)); }) };
      return;
    }
    var rhy = pick(RHY), cur = top, notes = [];
    for (var i = 0; i < rhy.length; i++) {
      notes.push(cur);
      cur += pick([-1, -1, 1, 1, 2, -2, 0]);
      cur = Math.max(1, Math.min(MEL.length - 1, cur));
    }
    phrase = { rhy: rhy, notes: notes };
  }

  function schedule(s, t) {
    var bar = Math.floor(s / 8), pos = s % 8, sec = bar % 16;
    var ch = PROG[sec], root = ch[0], voicing = ch.slice(1);
    var intro = bar < 2;                                         // 2 ô nhịp đầu: nhẹ, chưa có trống
    if (pos === 0) {
      pad(t, voicing, EIGHTH * 8);
      if (bar % 2 === 0) newPhrase(voicing);
      if (sec === 8 || sec === 0) glock(t, 84 + (sec ? 5 : 0), 0.05);
    }
    // bass nảy
    if (pos === 0) bass(t, root, EIGHTH * 2.4, 0.2);
    if (pos === 3) bass(t, root, EIGHTH * 0.9, 0.13);
    if (pos === 4) bass(t, root + 12, EIGHTH * 1.2, 0.12);
    if (pos === 6) bass(t, root + 7, EIGHTH * 1.6, 0.13);
    // piano điện phách lệch
    if (pos % 2 === 1) ep(t, voicing, pos === 3 || pos === 7 ? 0.05 : 0.04, EIGHTH * 0.7);
    // trống rất nhẹ
    if (!intro) {
      if (pos === 0 || pos === 4) kick(t);
      if (pos === 2 || pos === 6) noise(t, "bandpass", 1900, 1.2, 0.06, 0.08, 0.1);          // búng tay
      noise(t + (pos % 2 ? 0.012 : 0), "highpass", 7000, 0.7, pos % 2 ? 0.035 : 0.02, 0.04, -0.3); // shaker
    }
    // giai điệu
    if (phrase) {
      var k = phrase.rhy.indexOf((bar % 2) * 8 + pos);
      if (k >= 0) kalimba(t + rnd(0, 0.008), MEL[phrase.notes[k]], k === 0 ? 0.13 : rnd(0.08, 0.11), rnd(-0.15, 0.25));
    }
  }

  function tick() {
    while (nextT < ctx.currentTime + 0.3) { schedule(step, nextT); nextT += EIGHTH; step++; }
  }

  function start() {
    playing = true; ui();
    if (!ctx) build();
    if (stopTimer) { clearTimeout(stopTimer); stopTimer = null; }
    var go = function () {
      disarm();                                       // âm thanh đã chạy thật → bỏ theo dõi thao tác đầu
      if (!playing) return;
      if (!timer) { step = Math.ceil(step / 16) * 16; nextT = ctx.currentTime + 0.12; timer = setInterval(tick, 80); }
      var now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(VOL, now + 4);
    };
    if (ctx.state !== "running") ctx.resume().then(go, function () {}); else go();
  }

  function stop() {
    playing = false; ui();
    if (!ctx) return;
    var now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0, now + 0.8);
    stopTimer = setTimeout(function () {
      if (playing) return;
      clearInterval(timer); timer = null; ctx.suspend();
    }, 900);
  }

  btn.addEventListener("click", function () {
    disarm();
    if (playing) { stop(); save("off"); } else { start(); save("on"); }
  });

  /* lần thao tác đầu tiên của khách (trừ khi khách đã tắt nhạc trước đó) */
  var EVENTS = ["pointerdown", "pointerup", "touchend", "keydown", "click"];
  function first(e) {
    if (e.target && btn.contains(e.target)) return;   // nút BGM tự xử lý
    if (e.type === "keydown" && (e.key === "Escape" || e.key === "Tab")) return;
    start();   // trên điện thoại, chạm-cuộn chưa đủ để trình duyệt cho phát: giữ theo dõi tới khi âm thanh chạy thật
  }
  function disarm() { EVENTS.forEach(function (ev) { window.removeEventListener(ev, first, true); }); }
  if (pref() !== "off") EVENTS.forEach(function (ev) { window.addEventListener(ev, first, true); });

  document.addEventListener("visibilitychange", function () {
    if (!ctx) return;
    if (document.hidden) ctx.suspend(); else if (playing) ctx.resume();
  });
})();
