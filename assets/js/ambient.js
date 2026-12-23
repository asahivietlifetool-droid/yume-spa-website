/* Yume – nhạc nền bản 3 (1/12/2026): bossa nova kiểu quán cà phê – nhẹ, tươi, thong thả, dễ chịu cả khi đang mệt.
   Giám đốc: "cho bài khác đi và để âm lượng nhỏ hơn 1 chút nữa" → âm lượng tổng 0,09 (bản 2: 0,13).
   Nhạc do trình duyệt tự sinh bằng Web Audio: không có tệp nhạc, không vướng bản quyền, không tốn dung lượng tải.
   - Sol trưởng, 90 BPM, vòng hợp âm jazz–bossa: Gmaj7 Em7 Am7 D7 | Bm7 E7 Am7 D7 | Cmaj7 Bm7 Am7 D7 | Gmaj7 Em7 Am7 D7.
   - Nhạc cụ: sáo (giai điệu, có rung nhẹ), guitar dây nylon gảy nhịp bossa, contrabass, chổi trống + gõ vành trống (clave bossa),
     thỉnh thoảng tiếng chuông gió nhỏ.
   - Trình duyệt không cho tự phát âm thanh khi vừa mở trang → nhạc lên dần (4 giây) ngay lần chạm / bấm / gõ phím đầu tiên.
   - Nút BGM ở góc dưới để tắt / bật; trang nhớ lựa chọn (localStorage "yume-bgm"). Tự tạm dừng khi khách chuyển tab.
   Muốn thay bằng bản nhạc thu sẵn (có giấy phép): đổi phần "máy phát" bên dưới thành thẻ <audio>, giữ nguyên nút. */
(function () {
  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;

  var KEY = "yume-bgm";
  var VOL = 0.09;                 // âm lượng tổng – nhỏ, nền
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
  if (window.YUME_GUARD) window.YUME_GUARD.watch(function (moving) {   // không che giá và nút (guard.js)
    var off = window.YUME_GUARD.hit(btn.getBoundingClientRect(), -2);
    if (off || !moving) btn.classList.toggle("is-away", off);
  });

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
  var BPM = 90, EIGHTH = 60 / BPM / 2;
  // hợp âm: [bass, ...bè guitar]
  var G7 = [43, 59, 62, 66], Em = [40, 59, 62, 67], Am = [45, 60, 64, 67], D7 = [38, 60, 62, 66],
      Bm = [47, 57, 62, 66], E7 = [40, 56, 62, 64], C7m = [36, 59, 64, 67];
  var PROG = [G7, Em, Am, D7, Bm, E7, Am, D7, C7m, Bm, Am, D7, G7, Em, Am, D7];   // 16 ô nhịp ≈ 43 giây
  var MEL = [67, 69, 71, 74, 76, 79, 81, 83, 86];                                  // ngũ cung Sol trưởng (G A B D E), Sol4 → Rê6
  var RHY = [                                                                       // nhịp giai điệu 2 ô (16 móc đơn), thưa và thong thả
    [0, 3, 6, 8, 12],
    [0, 2, 3, 6, 10, 11],
    [1, 3, 4, 8, 11, 14],
    [0, 4, 6, 7, 10, 12]
  ];
  var LEN = { 0: 2.6, 3: 1.6, 6: 1.6, 8: 2.6, 12: 2.4 };                            // độ dài nốt (theo móc đơn), mặc định 1.4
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
    var soft = ctx.createBiquadFilter(); soft.type = "lowpass"; soft.frequency.value = 6500;
    bus.connect(soft); soft.connect(master);
    // vang phòng nhỏ ấm
    var rev = ctx.createConvolver(), len = Math.floor(ctx.sampleRate * 2.2), ib = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var ch = 0; ch < 2; ch++) { var d = ib.getChannelData(ch); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8); }
    rev.buffer = ib;
    var rg = ctx.createGain(); rg.gain.value = 0.28;
    var rt = ctx.createBiquadFilter(); rt.type = "lowpass"; rt.frequency.value = 3500;
    bus.connect(rev); rev.connect(rt); rt.connect(rg); rg.connect(master);
    noiseBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.5), ctx.sampleRate);
    var nd = noiseBuf.getChannelData(0); for (var j = 0; j < nd.length; j++) nd[j] = Math.random() * 2 - 1;
  }

  function out(node, pan) {
    if (ctx.createStereoPanner) { var p = ctx.createStereoPanner(); p.pan.value = pan || 0; node.connect(p); p.connect(bus); }
    else node.connect(bus);
  }
  function env(g, t, a, peak, d) {
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  }

  // sáo: tiếng tròn, vào nhẹ, rung (vibrato) chậm, có chút hơi thở
  function flute(t, m, vel, dur) {
    var f = mtof(m);
    var o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f;
    var o2 = ctx.createOscillator(); o2.type = "triangle"; o2.frequency.value = f * 2;
    var vib = ctx.createOscillator(); vib.frequency.value = 5.2;
    var vg = ctx.createGain(); vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(f * 0.006, t + 0.35);
    vib.connect(vg); vg.connect(o.frequency); vg.connect(o2.frequency);
    var g = ctx.createGain(), g2 = ctx.createGain(); g2.gain.value = 0.08;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vel, t + 0.07);
    g.gain.setValueAtTime(vel * 0.85, t + dur * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.15);
    o.connect(g); o2.connect(g2); g2.connect(g); out(g, 0.15);
    // hơi thở
    var s = ctx.createBufferSource(); s.buffer = noiseBuf;
    var bf = ctx.createBiquadFilter(); bf.type = "bandpass"; bf.frequency.value = f * 2; bf.Q.value = 2;
    var bg = ctx.createGain(); env(bg, t, 0.03, vel * 0.12, 0.18);
    s.connect(bf); bf.connect(bg); out(bg, 0.15);
    [o, o2, vib].forEach(function (x) { x.start(t); x.stop(t + dur + 0.2); }); s.start(t); s.stop(t + 0.2);
  }
  // guitar dây nylon: gảy mềm, tắt nhanh vừa
  function nylon(t, m, vel, pan) {
    var f = mtof(m);
    var o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = f;
    var o2 = ctx.createOscillator(); o2.type = "sawtooth"; o2.frequency.value = f;
    var g2 = ctx.createGain(); g2.gain.value = 0.18;
    var fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.Q.value = 0.8;
    fl.frequency.setValueAtTime(f * 6, t); fl.frequency.exponentialRampToValueAtTime(f * 1.5, t + 0.35);
    var g = ctx.createGain(); env(g, t, 0.005, vel, 0.9);
    o.connect(fl); o2.connect(g2); g2.connect(fl); fl.connect(g); out(g, pan);
    o.start(t); o2.start(t); o.stop(t + 1); o2.stop(t + 1);
  }
  function strum(t, notes, vel) { notes.forEach(function (m, i) { nylon(t + i * 0.012, m, vel * (i ? 0.85 : 1), -0.25 + i * 0.12); }); }
  // contrabass
  function bass(t, m, len, vel) {
    var o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = mtof(m);
    var o2 = ctx.createOscillator(); o2.type = "triangle"; o2.frequency.value = mtof(m) * 2;
    var g = ctx.createGain(), g2 = ctx.createGain(); g2.gain.value = 0.25;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g); o2.connect(g2); g2.connect(g); out(g, 0); o.start(t); o2.start(t); o.stop(t + len + 0.05); o2.stop(t + len + 0.05);
  }
  function noise(t, type, freq, q, vel, dur, pan) {
    var s = ctx.createBufferSource(); s.buffer = noiseBuf;
    var f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    var g = ctx.createGain(); env(g, t, 0.004, vel, dur);
    s.connect(f); f.connect(g); out(g, pan); s.start(t); s.stop(t + dur + 0.02);
  }
  function rim(t) {
    var o = ctx.createOscillator(); o.type = "square"; o.frequency.value = 1700;
    var f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1900; f.Q.value = 4;
    var g = ctx.createGain(); env(g, t, 0.001, 0.05, 0.05);
    o.connect(f); f.connect(g); out(g, 0.3); o.start(t); o.stop(t + 0.06);
  }
  function chime(t) {
    var f = rnd(2200, 3200);
    var o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f;
    var g = ctx.createGain(); env(g, t, 0.003, 0.012, 3);
    o.connect(g); out(g, rnd(-0.6, 0.6)); o.start(t); o.stop(t + 3.1);
  }

  // câu sáo 2 ô nhịp; 55% nhắc lại nhịp + đường nét câu trước để nghe có chủ đề
  function newPhrase(chord) {
    var top = nearest(chord[chord.length - 1] + 12);
    if (phrase && Math.random() < 0.55) {
      var sh = top - phrase.notes[0];
      phrase = { rhy: phrase.rhy, notes: phrase.notes.map(function (n, i) { var v = n + sh + (i === phrase.notes.length - 1 ? pick([-1, 0, 1]) : 0); return Math.max(0, Math.min(MEL.length - 1, v)); }) };
      return;
    }
    var rhy = pick(RHY), cur = top, notes = [];
    for (var i = 0; i < rhy.length; i++) { notes.push(cur); cur = Math.max(0, Math.min(MEL.length - 1, cur + pick([-1, -1, 1, 1, 2, -2]))); }
    phrase = { rhy: rhy, notes: notes };
  }

  // guitar bossa: các phách gảy trong 1 ô (8 móc đơn)
  var GTR = [[0, 3, 4, 6], [1, 3, 5, 6]];
  // clave bossa trên 2 ô (16 móc đơn)
  var CLAVE = [0, 3, 6, 10, 13];

  function schedule(s, t) {
    var bar = Math.floor(s / 8), pos = s % 8, sec = bar % 16, p16 = (bar % 2) * 8 + pos;
    var ch = PROG[sec], root = ch[0], voicing = ch.slice(1);
    var intro = bar < 2;
    if (pos === 0 && bar % 2 === 0) newPhrase(voicing);
    // contrabass: phách 1 (dài) – nốt 5 ở phách 3, có nốt dẫn
    if (pos === 0) bass(t, root, EIGHTH * 2.6, 0.22);
    if (pos === 3) bass(t, root + 7, EIGHTH * 0.9, 0.14);
    if (pos === 4) bass(t, root + 7, EIGHTH * 2.4, 0.16);
    if (pos === 7) bass(t, root + (sec % 2 ? 5 : 2), EIGHTH * 0.9, 0.1);
    // guitar
    if (GTR[bar % 2].indexOf(pos) >= 0) strum(t, voicing, pos === 0 ? 0.06 : 0.045);
    // chổi trống + gõ vành
    if (!intro) {
      noise(t, "highpass", 5200, 0.6, pos % 2 ? 0.018 : 0.028, EIGHTH * 0.9, -0.2);
      if (CLAVE.indexOf(p16) >= 0) rim(t);
    }
    // sáo
    if (phrase && !intro) {
      var k = phrase.rhy.indexOf(p16);
      if (k >= 0) flute(t + rnd(0, 0.01), MEL[phrase.notes[k]], k === 0 ? 0.07 : rnd(0.05, 0.065), EIGHTH * (LEN[phrase.rhy[k]] || 1.4));
    }
    if (pos === 0 && sec === 0 && bar > 0) chime(t + 0.1);
    if (Math.random() < 0.006) chime(t);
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
