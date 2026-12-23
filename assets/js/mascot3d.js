/* Yume – cô gái linh vật 3D thật (WebGL, three.js r170), 30/11/2026.
   Nhân vật dựng hoàn toàn bằng code (không dùng mô hình của ai): dáng chibi toàn thân, tô bóng kiểu anime (toon) + viền nét,
   váy hồng be, nơ eo vàng, logo bướm + "Yume BEAUTY SPA & NAIL" trên ngực, kẹp tóc bướm vàng, móng tay vàng hồng ánh kim.
   Chuyển động: thở / lơ lửng, quay đầu + người nhìn theo con trỏ, chớp mắt, tóc đung đưa,
   "m-wave" vẫy tay, "m-hop" nhảy lên, "m-dance" nhảy xoay một vòng (mascot.js phát các sự kiện này).
   Nạp từ mascot.js; lỗi / máy không có WebGL → mascot.js giữ hình 2.5D. */
import * as THREE from "./vendor/three.module.min.js";   // three.js r170 (MIT) lưu trong web, không phụ thuộc CDN

export function create(holder, box) {
  const base = document.documentElement.getAttribute("data-base") || "";
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  const mobile = window.matchMedia("(max-width: 760px)").matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const canvas = renderer.domElement;
  canvas.className = "m-canvas";
  canvas.setAttribute("aria-hidden", "true");
  holder.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 0.75, 0.1, 50);
  camera.position.set(0, 1.62, 6.6);
  camera.lookAt(0.08, 1.42, 0);       // chừa khoảng trên đầu khi nhảy

  function resize() {
    const w = holder.clientWidth || 170, h = holder.clientHeight || 230;
    renderer.setSize(w, h, false);
    canvas.style.width = "100%"; canvas.style.height = "100%";
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  /* ---------- ánh sáng ---------- */
  scene.add(new THREE.HemisphereLight(0xfff6ee, 0xe8c9c0, 1.1));
  const key = new THREE.DirectionalLight(0xffffff, 1.9); key.position.set(2.5, 4, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffd9e0, 1.1); rim.position.set(-3, 2.5, -4); scene.add(rim);

  /* ---------- vật liệu ---------- */
  const grad = new THREE.DataTexture(new Uint8Array([150, 150, 150, 255, 210, 210, 210, 255, 255, 255, 255, 255]), 3, 1, THREE.RGBAFormat);
  grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true;
  const toon = (c) => new THREE.MeshToonMaterial({ color: c, gradientMap: grad });
  const M = {
    skin: toon(0xfadfce), skinShade: toon(0xeec2ad), hair: toon(0x4a302b), hairDark: toon(0x3a2522),
    dress: toon(0xeeb3b6), dressDeep: toon(0xe7b0a6), white: toon(0xfffaf6), shoe: toon(0xe9d2bf),
    eye: new THREE.MeshBasicMaterial({ color: 0x2a1c1b }), iris: new THREE.MeshBasicMaterial({ color: 0x6e4434 }),
    shine: new THREE.MeshBasicMaterial({ color: 0xffffff }), mouth: new THREE.MeshBasicMaterial({ color: 0xc45f6c }),
    blush: new THREE.MeshBasicMaterial({ color: 0xf29a9a, transparent: true, opacity: 0.42, depthWrite: false }),
    gold: new THREE.MeshStandardMaterial({ color: 0xd4ad55, metalness: 0.75, roughness: 0.28, emissive: 0x4a3510, emissiveIntensity: 0.6 }),
    nail: new THREE.MeshStandardMaterial({ color: 0xf0c2ae, metalness: 0.55, roughness: 0.2, emissive: 0x5a3020, emissiveIntensity: 0.35 })
  };
  const OUT = new THREE.MeshBasicMaterial({ color: 0x4a3230, side: THREE.BackSide });
  function part(geo, mat, outline, k) {
    const m = new THREE.Mesh(geo, mat);
    if (outline !== false) { const o = new THREE.Mesh(geo, OUT); o.scale.setScalar(k || 1.045); m.add(o); }
    return m;
  }
  const S = (r, w, h) => new THREE.SphereGeometry(r, w || 24, h || 18);
  const C = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 14);

  /* ---------- logo trên ngực ---------- */
  function logoTexture() {
    const cv = document.createElement("canvas"); cv.width = cv.height = 256;
    const g = cv.getContext("2d");
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    const draw = (img) => {
      g.clearRect(0, 0, 256, 256);
      if (img) g.drawImage(img, 70, 14, 116, 103);
      g.fillStyle = "#B4862C"; g.textAlign = "center";
      g.font = "600 56px 'Shippori Mincho', 'Yu Mincho', serif"; g.fillText("Yume", 128, 178);
      g.font = "600 19px 'Noto Sans', Arial, sans-serif"; g.fillText("BEAUTY SPA & NAIL", 128, 214);
      tex.needsUpdate = true;
    };
    draw(null);
    const img = new Image();
    img.onload = () => draw(img);
    img.src = new URL(base + "assets/img/icon-gold.svg", location.href).href;
    return tex;
  }

  /* ---------- dựng người ---------- */
  const root = new THREE.Group(); scene.add(root);
  const fig = new THREE.Group(); root.add(fig);

  // chân + giày
  for (const s of [-1, 1]) {
    const leg = part(C(0.083, 0.4), M.skin); leg.position.set(0.12 * s, 0.43, 0); fig.add(leg);
    const shoe = part(S(0.11), M.shoe); shoe.scale.set(1, 0.68, 1.4); shoe.position.set(0.12 * s, 0.1, 0.05); fig.add(shoe);
  }

  const body = new THREE.Group(); body.position.y = 0.95; fig.add(body);
  // váy xòe
  // điểm của LatheGeometry đi từ dưới lên để mặt ngoài quay ra ngoài
  const skirtPts = [[0, -0.56], [0.48, -0.56], [0.49, -0.52], [0.4, -0.33], [0.31, -0.1], [0.26, 0.03], [0, 0.03]].map((p) => new THREE.Vector2(p[0], p[1]));
  const skirt = part(new THREE.LatheGeometry(skirtPts, 44), M.dress, true, 1.03); body.add(skirt);
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.485, 0.024, 8, 56), M.white); hem.rotation.x = Math.PI / 2; hem.position.y = -0.545; body.add(hem);
  // thân áo
  const torso = part(C(0.245, 0.3), M.dress); torso.position.y = 0.27; torso.scale.set(1, 1, 0.78); body.add(torso);
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.028, 8, 44), M.gold); belt.rotation.x = Math.PI / 2; belt.scale.set(1, 0.78, 1); belt.position.y = 0.07; body.add(belt);
  const bow = new THREE.Group(); bow.position.set(0, 0.075, 0.2); body.add(bow);
  for (const s of [-1, 1]) { const w = part(S(0.05, 12, 10), M.gold, false); w.scale.set(1.3, 0.75, 0.45); w.position.x = 0.055 * s; bow.add(w); }
  // cổ áo trắng
  const collar = part(S(0.2), M.white); collar.scale.set(1.05, 0.32, 0.85); collar.position.y = 0.53; body.add(collar);
  // logo
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), new THREE.MeshBasicMaterial({ map: logoTexture(), transparent: true }));
  logo.position.set(0, 0.29, 0.198); body.add(logo);
  // cổ
  const neck = part(new THREE.CylinderGeometry(0.072, 0.08, 0.16, 14), M.skin); neck.position.y = 0.61; body.add(neck);

  // tay trái (buông) và tay phải (giơ lên khoe móng)
  function arm(s) {
    const g = new THREE.Group(); g.position.set(0.29 * s, 0.45, 0);
    const puff = part(S(0.105), M.dress); puff.scale.set(1, 0.9, 1); g.add(puff);
    const upper = part(C(0.066, 0.32), M.skin); upper.position.y = -0.24; g.add(upper);
    const hand = part(S(0.078), M.skin); hand.position.y = -0.48; g.add(hand);
    body.add(g);
    return { g, hand };
  }
  const armL = arm(-1), armR = arm(1);
  armL.g.rotation.z = -0.16;
  // ngón tay + móng (tay phải)
  for (let i = 0; i < 4; i++) {
    const x = -0.045 + i * 0.03;
    const f = part(C(0.02, 0.06), M.skin, true, 1.12); f.position.set(x, -0.575 - (i === 1 || i === 2 ? 0.012 : 0), 0.02); armR.g.add(f);
    const n = new THREE.Mesh(S(0.021, 10, 8), M.nail); n.scale.set(1, 1.35, 0.6); n.position.set(x, -0.615 - (i === 1 || i === 2 ? 0.012 : 0), 0.035); armR.g.add(n);
  }
  const thumb = part(C(0.02, 0.05), M.skin, true, 1.12); thumb.position.set(-0.07, -0.5, 0.03); thumb.rotation.z = 0.8; armR.g.add(thumb);
  const ARM_UP = 2.45;
  armR.g.rotation.z = ARM_UP;

  // đầu
  const head = new THREE.Group(); head.position.y = 0.66; body.add(head);
  const hairLong = part(new THREE.LatheGeometry([[0, -0.63], [0.26, -0.63], [0.37, -0.5], [0.43, -0.22], [0.465, 0.12], [0.43, 0.4], [0, 0.47]].map((p) => new THREE.Vector2(p[0], p[1])), 40), M.hairDark, true, 1.03);
  hairLong.position.set(0, 0, -0.13); hairLong.scale.set(1, 1, 0.62); head.add(hairLong);
  const face = part(S(0.44, 36, 28), M.skin); face.position.y = 0.4; face.scale.set(1, 0.98, 0.94); head.add(face);
  const hairBack = part(S(0.452, 32, 24), M.hair); hairBack.position.set(0, 0.42, -0.085); head.add(hairBack);
  const cap = part(new THREE.SphereGeometry(0.47, 36, 18, 0, Math.PI * 2, 0, Math.PI * 0.4), M.hair, false); cap.position.set(0, 0.45, -0.01); head.add(cap);
  const fringe = part(S(0.3), M.hair); fringe.scale.set(1.42, 0.5, 0.55); fringe.position.set(0, 0.63, 0.25); fringe.rotation.x = -0.25; head.add(fringe);
  for (const s of [-1, 1]) {
    const side = part(C(0.08, 0.5), M.hair); side.position.set(0.39 * s, 0.18, 0.12); side.rotation.z = 0.08 * s; head.add(side);
    const tuft = part(S(0.12), M.hair); tuft.scale.set(0.9, 0.55, 0.5); tuft.position.set(0.2 * s, 0.62, 0.31); tuft.rotation.z = -0.5 * s; head.add(tuft);
  }
  // mặt
  const eyes = [];
  for (const s of [-1, 1]) {
    const e = new THREE.Group(); e.position.set(0.155 * s, 0.36, 0.392); e.rotation.y = 0.33 * s; head.add(e);
    const dark = new THREE.Mesh(S(0.078, 18, 14), M.eye); dark.scale.set(0.85, 1.3, 0.62); dark.position.z = 0.012; e.add(dark);
    const iris = new THREE.Mesh(S(0.05, 14, 10), M.iris); iris.scale.set(0.82, 1, 0.5); iris.position.set(0, -0.028, 0.042); e.add(iris);
    const hi = new THREE.Mesh(S(0.024, 10, 8), M.shine); hi.position.set(0.022, 0.042, 0.055); e.add(hi);
    const hi2 = new THREE.Mesh(S(0.012, 8, 6), M.shine); hi2.position.set(-0.02, -0.04, 0.055); e.add(hi2);
    const lash = new THREE.Mesh(new THREE.TorusGeometry(0.074, 0.014, 6, 18, Math.PI), M.eye); lash.position.set(0, 0.03, 0.03); lash.scale.set(1.05, 1.15, 1); lash.rotation.z = -0.12 * s; e.add(lash);
    eyes.push(e);
    const brow = new THREE.Mesh(C(0.011, 0.075), new THREE.MeshBasicMaterial({ color: 0x5a3d36 })); brow.rotation.z = Math.PI / 2 + 0.12 * s; brow.position.set(0.155 * s, 0.505, 0.405); head.add(brow);
    const blush = new THREE.Mesh(new THREE.CircleGeometry(0.068, 24), M.blush); blush.position.set(0.255 * s, 0.27, 0.37); blush.rotation.y = 0.62 * s; head.add(blush);
  }
  const nose = new THREE.Mesh(S(0.016, 8, 6), M.skinShade); nose.position.set(0, 0.3, 0.43); head.add(nose);
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.013, 6, 18, Math.PI), M.mouth); mouth.rotation.z = Math.PI; mouth.position.set(0, 0.215, 0.405); head.add(mouth);
  // kẹp tóc bướm vàng
  const clip = new THREE.Group(); clip.position.set(0.3, 0.73, 0.22); clip.rotation.set(-0.35, 0.45, 0.35); head.add(clip);
  for (const s of [-1, 1]) {
    const up = new THREE.Mesh(S(0.07, 12, 10), M.gold); up.scale.set(1, 0.72, 0.25); up.position.set(0.062 * s, 0.03, 0); up.rotation.z = 0.5 * s; clip.add(up);
    const lo = new THREE.Mesh(S(0.05, 12, 10), M.gold); lo.scale.set(1, 0.72, 0.25); lo.position.set(0.046 * s, -0.045, 0); lo.rotation.z = -0.45 * s; clip.add(lo);
  }

  /* ---------- điều khiển ---------- */
  const BASE_YAW = -0.32;            // hơi quay mặt vào trang
  let tx = 0, ty = 0, lx = 0, ly = 0;
  let waveT = -1, hopT = -1, danceT = -1, blinkAt = 1.5, blinkT = -1, lookAroundAt = 6;
  window.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.45)));
    ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * 0.3)) / (window.innerHeight * 0.6)));
  }, { passive: true });
  box.addEventListener("m-wave", () => { waveT = 0; if (hopT < 0) hopT = 0; });
  box.addEventListener("m-hop", () => { if (hopT < 0 && danceT < 0) hopT = 0; });
  box.addEventListener("m-dance", () => { danceT = 0; waveT = 0; });

  const ease = (p) => p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  const clock = new THREE.Clock();
  let running = true, raf = 0, skip = false;

  function frame() {
    raf = requestAnimationFrame(frame);
    if (box.classList.contains("is-away")) { clock.getDelta(); return; }   // đang ẩn (guard.js): không vẽ
    if (mobile && (skip = !skip)) return;          // điện thoại: 30 hình/giây cho nhẹ
    const dt = Math.min(clock.getDelta(), 0.1) * (mobile ? 1 : 1), t = clock.elapsedTime;

    // thỉnh thoảng tự nhìn quanh khi khách không rê chuột
    if (t > lookAroundAt) { lookAroundAt = t + 6 + Math.random() * 6; tx = (Math.random() - 0.7) * 1.2; ty = (Math.random() - 0.5) * 0.4; }
    lx += (tx - lx) * Math.min(1, dt * 4); ly += (ty - ly) * Math.min(1, dt * 4);

    // thở + lơ lửng
    let y = Math.sin(t * 2.1) * 0.022, yaw = BASE_YAW + lx * 0.22, sq = 1;
    torso.scale.y = 1 + Math.sin(t * 2.1) * 0.012;

    if (hopT >= 0) {
      hopT += dt; const p = hopT / 0.55;
      if (p >= 1) hopT = -1; else { y += Math.sin(Math.PI * p) * 0.32; sq = p < 0.12 || p > 0.88 ? 0.95 : 1.02; }
    }
    if (danceT >= 0) {
      danceT += dt; const p = danceT / 1.1;
      if (p >= 1) danceT = -1; else { yaw += Math.PI * 2 * ease(p); y += Math.sin(Math.PI * p) * 0.4; }
    }
    fig.position.y = y; fig.rotation.y = yaw; fig.scale.set(2 - sq, sq, 2 - sq);

    // đầu nhìn theo con trỏ, tóc đung đưa
    head.rotation.y = lx * 0.5; head.rotation.x = ly * 0.28; head.rotation.z = -lx * 0.08 + Math.sin(t * 1.3) * 0.02;
    hairLong.rotation.x = Math.sin(t * 1.7) * 0.03 - (hopT >= 0 ? 0.06 : 0);
    hairLong.rotation.y = -lx * 0.12;

    // tay
    armL.g.rotation.z = -0.16 + Math.sin(t * 1.4) * 0.03;
    if (waveT >= 0) {
      waveT += dt; const p = waveT / 1.3;
      if (p >= 1) waveT = -1; else armR.g.rotation.z = ARM_UP + Math.sin(p * Math.PI * 6) * 0.32 * (1 - p * 0.4);
    } else armR.g.rotation.z = ARM_UP + Math.sin(t * 1.6) * 0.05;
    armR.g.rotation.x = -0.15;

    // chớp mắt
    if (blinkT < 0 && t > blinkAt) blinkT = 0;
    if (blinkT >= 0) {
      blinkT += dt; const p = blinkT / 0.16;
      const k = p >= 1 ? 1 : Math.max(0.08, Math.abs(1 - 2 * p));
      eyes.forEach((e) => { e.scale.y = k; });
      if (p >= 1) { blinkT = -1; blinkAt = t + 2.2 + Math.random() * 3.5; }
    }

    renderer.render(scene, camera);
  }
  frame();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && running) { running = false; cancelAnimationFrame(raf); }
    else if (!document.hidden && !running) { running = true; clock.getDelta(); frame(); }
  });
  return { dispose() { cancelAnimationFrame(raf); renderer.dispose(); canvas.remove(); } };
}
