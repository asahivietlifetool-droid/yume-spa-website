/* Yume – nhạc nền nhẹ phong cách Nhật (琴 + オルゴール + 風鈴), 30/11/2026.
   Nhạc do trình duyệt tự sinh bằng Web Audio theo âm giai 陽音階 (Rê – Mi – Sol – La – Si):
   không có tệp nhạc, không vướng bản quyền, không tốn dung lượng tải.
   - Trình duyệt không cho tự phát âm thanh khi vừa mở trang → nhạc lên dần (4 giây, âm lượng nhỏ)
     ngay lần chạm / bấm / gõ phím đầu tiên của khách.
   - Nút ♪ ở góc dưới để tắt / bật; trang nhớ lựa chọn (localStorage "yume-bgm").
   - Tự tạm dừng khi khách chuyển sang tab khác.
   Muốn thay bằng bản nhạc thu sẵn (có giấy phép): đổi phần "máy phát" bên dưới thành thẻ <audio>, giữ nguyên nút. */
(function () {
  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;

  var KEY = "yume-bgm";
  var VOL = 0.14;                 // âm lượng tổng – nhỏ, nền
  var lang = document.documentElement.lang || "ja";
  var L = ({
    ja: { on: "BGMを止める", off: "BGMを流す", tag: "BGM" },
    vi: { on: "Tắt nhạc nền", off: "Bật nhạc nền", tag: "Nhạc" },
    en: { on: "Turn music off", off: "Play music", tag: "Music" }
  })[lang] || { on: "BGMを止める", off: "BGMを流す", tag: "BGM" };

  function pref() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  /* ---------- nút ♪ ---------- */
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
  var ctx, master, bus, timer = null, nextT = 0, step = 0, stopTimer = null;
  var BEAT = 60 / 64, EIGHTH = BEAT / 2;            // 64 BPM, lưới móc đơn
  var SCALE = [0, 2, 5, 7, 9];                        // 陽音階 trên Rê
  var ROOT = 62;                                      // Rê 4 (MIDI)
  var CHORDS = [[50, 57], [55, 62], [50, 57], [57, 64], [50, 57], [55, 62], [52, 59], [57, 64]]; // D G D A D G E A (quãng 5 trống)
  var RHYTHMS = [
    [0, 2, 4, 6, 8, 12],
    [0, 3, 4, 6, 8, 11, 12],
    [0, 2, 3, 4, 8, 10, 12],
    [0, 4, 6, 8, 10, 11, 12],
    [0, 2, 4, 8, 9, 10, 12]
  ];
  var motif = null, padNodes = [];

  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function deg(i) { var o = Math.floor(i / 5), r = ((i % 5) + 5) % 5; return ROOT + o * 12 + SCALE[r]; } // bậc → MIDI
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  function impulse(sec, decay) {
    var rate = ctx.sampleRate, len = Math.floor(rate * sec), buf = ctx.createBuffer(2, len, rate);
    for (var ch = 0; ch < 2; ch++) {
      var d = buf.getChannelData(ch);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }

  function build() {
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0;
    var comp = ctx.createDynamicsCompressor(); comp.threshold.value = -26; comp.ratio.value = 3;
    master.connect(comp); comp.connect(ctx.destination);
    bus = ctx.createGain();
    var soft = ctx.createBiquadFilter(); soft.type = "lowpass"; soft.frequency.value = 5200;
    bus.connect(soft); soft.connect(master);
    // vang nhẹ như phòng gỗ
    var rev = ctx.createConvolver(); rev.buffer = impulse(3.4, 2.6);
    var revTone = ctx.createBiquadFilter(); revTone.type = "lowpass"; revTone.frequency.value = 2800;
    var revGain = ctx.createGain(); revGain.gain.value = 0.45;
    bus.connect(rev); rev.connect(revTone); revTone.connect(revGain); revGain.connect(master);
  }

  function out(node, pan) {
    if (ctx.createStereoPanner) { var p = ctx.createStereoPanner(); p.pan.value = pan || 0; node.connect(p); p.connect(bus); }
    else node.connect(bus);
  }

  // 琴: gảy dây – tiếng đầu sáng rồi tối dần, hơi uốn cao độ lúc gảy
  function koto(t, m, vel, pan) {
    var f = mtof(m), dur = 2.8;
    var o1 = ctx.createOscillator(); o1.type = "triangle";
    o1.frequency.setValueAtTime(f * 0.992, t); o1.frequency.exponentialRampToValueAtTime(f, t + 0.06);
    var o2 = ctx.createOscillator(); o2.type = "sine"; o2.frequency.value = f * 2.004;
    var g2 = ctx.createGain(); g2.gain.value = 0.3;
    var flt = ctx.createBiquadFilter(); flt.type = "lowpass"; flt.Q.value = 1.6;
    flt.frequency.setValueAtTime(Math.min(f * 9, 9000), t); flt.frequency.exponentialRampToValueAtTime(f * 1.6, t + 0.7);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o1.connect(flt); o2.connect(g2); g2.connect(flt); flt.connect(g); out(g, pan);
    o1.start(t); o2.start(t); o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }

  // オルゴール: tiếng thép trong, có bồi âm lệch đặc trưng hộp nhạc
  function box(t, m, vel, pan) {
    var f = mtof(m), dur = 2.2;
    var o1 = ctx.createOscillator(); o1.type = "sine"; o1.frequency.value = f;
    var o2 = ctx.createOscillator(); o2.type = "sine"; o2.frequency.value = f * 4.17;
    var g1 = ctx.createGain(), g2 = ctx.createGain();
    g1.gain.setValueAtTime(0.0001, t); g1.gain.exponentialRampToValueAtTime(vel, t + 0.003); g1.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g2.gain.setValueAtTime(0.0001, t); g2.gain.exponentialRampToValueAtTime(vel * 0.22, t + 0.002); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    o1.connect(g1); o2.connect(g2); out(g1, pan); out(g2, pan);
    o1.start(t); o2.start(t); o1.stop(t + dur + 0.05); o2.stop(t + 0.4);
  }

  // 風鈴: thỉnh thoảng một tiếng chuông gió rất nhỏ
  function chime(t) {
    var f = rnd(2300, 3400), dur = 4;
    [1, 2.76].forEach(function (k, i) {
      var o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f * k;
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(i ? 0.006 : 0.018, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); out(g, rnd(-0.7, 0.7)); o.start(t); o.stop(t + dur + 0.05);
    });
  }

  // nền hòa âm: quãng 5 trống, lên xuống chậm
  function pad(t, chord, len) {
    padNodes = padNodes.filter(function (n) { return n.end > t; });
    chord.forEach(function (m, i) {
      [-4, 4].forEach(function (cents) {
        var o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = mtof(m); o.detune.value = cents;
        var flt = ctx.createBiquadFilter(); flt.type = "lowpass"; flt.frequency.value = 650;
        var g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(i ? 0.012 : 0.016, t + 2.5);
        g.gain.setValueAtTime(i ? 0.012 : 0.016, t + len - 0.5); g.gain.linearRampToValueAtTime(0.0001, t + len + 2.5);
        o.connect(flt); flt.connect(g); out(g, i ? 0.25 : -0.25);
        o.start(t); o.stop(t + len + 2.6);
        padNodes.push({ end: t + len + 2.6 });
      });
    });
  }

  // câu nhạc 2 ô nhịp: giữ nhịp điệu + đường nét của câu trước (60%) để nghe có chủ đề, không ngẫu nhiên
  function newMotif(chord) {
    var rootDeg = SCALE.indexOf((chord[0] - ROOT + 120) % 12);
    if (rootDeg < 0) rootDeg = 0;
    if (motif && Math.random() < 0.6) {
      var shift = rootDeg + 5 - motif.notes[0];
      var notes = motif.notes.map(function (n, i) { return i < motif.notes.length - 2 ? n + shift : n + shift + pick([-1, 0, 1]); });
      motif = { rhythm: motif.rhythm, notes: notes.map(function (n) { return Math.max(0, Math.min(10, n)); }) };
      return;
    }
    var rhythm = pick(RHYTHMS), cur = rootDeg + pick([5, 7]), notes = [];
    for (var i = 0; i < rhythm.length; i++) {
      notes.push(cur);
      cur += pick([-2, -1, -1, 1, 1, 2]);
      cur = Math.max(1, Math.min(10, cur));
    }
    notes[notes.length - 1] = rootDeg + 5; // kết về âm chủ của hợp âm
    motif = { rhythm: rhythm, notes: notes };
  }

  function schedule(s, t) {
    var seg = Math.floor(s / 16), pos = s % 16;
    var chord = CHORDS[seg % CHORDS.length];
    if (pos === 0) {
      pad(t, chord, EIGHTH * 16);
      koto(t, chord[0], 0.09, -0.3);                       // nốt trầm mở câu
      newMotif(chord);
    }
    var rest = seg % 8 === 7;                               // cứ 8 câu nghỉ 1 câu cho "thở"
    if (!rest && motif) {
      var k = motif.rhythm.indexOf(pos);
      if (k >= 0) {
        var m = deg(motif.notes[k]);
        koto(t + rnd(0, 0.012), m, k === 0 ? 0.15 : rnd(0.09, 0.13), rnd(-0.2, 0.3));
        if (seg % 4 === 2) box(t + 0.005, m + 12, 0.05, 0.35); // câu thứ 3: hộp nhạc nhắc lại quãng 8 trên
      }
    }
    if (rest && pos === 4) box(t, deg(pick([7, 9, 10])) + 12, 0.045, 0.4);
    if (Math.random() < 0.012) chime(t + rnd(0, 0.3));
  }

  function tick() {
    while (nextT < ctx.currentTime + 0.35) { schedule(step, nextT); nextT += EIGHTH; step++; }
  }

  function start() {
    playing = true; ui();
    if (!ctx) build();
    if (stopTimer) { clearTimeout(stopTimer); stopTimer = null; }
    var go = function () {
      disarm();                                       // âm thanh đã chạy thật → bỏ theo dõi thao tác đầu
      if (!playing) return;
      if (!timer) { step = Math.ceil(step / 16) * 16; nextT = ctx.currentTime + 0.15; timer = setInterval(tick, 90); }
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
    if (e.target && btn.contains(e.target)) return;   // nút ♪ tự xử lý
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
