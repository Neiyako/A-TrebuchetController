/* ==========================================================
   three-scene.js — 封面三维背景（three.js，本地 vendor）
   仅作视觉与动效：一组细线抛物线（不同发射角）与一颗沿轨迹运动的小球，
   不描述机构结构。只在封面为当前页时渲染。
   ========================================================== */
(function () {
  const canvas = document.getElementById('coverBg');
  if (!canvas || !window.THREE) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (e) {
    canvas.style.display = 'none';
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearAlpha(0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 16 / 9, .1, 100);
  camera.position.set(0, 2.1, 13);
  camera.lookAt(0, .55, 0);

  const G = 9.8;

  // 以同一出射点、不同发射角生成抛物线
  function arcPoints(angleDeg, speed, z) {
    const a = THREE.MathUtils.degToRad(angleDeg);
    const tEnd = (2 * speed * Math.sin(a)) / G;
    const pts = [];
    for (let i = 0; i <= 90; i++) {
      const t = (tEnd * i) / 90;
      const x = speed * Math.cos(a) * t * .62;
      const y = speed * Math.sin(a) * t * .62 - .5 * G * t * t * .62 * .62;
      pts.push(new THREE.Vector3(x, y, z));
    }
    return pts;
  }

  const group = new THREE.Group();
  group.position.set(0.95, 1.22, 0);
  group.scale.set(.55, .55, .55);
  scene.add(group);

  // 用细管代替 Line，保证在任意缩放下都有可见的线宽
  [20, 26, 32, 38].forEach((a, i) => {
    const pts = arcPoints(a, 16.4, (i - 1.5) * .18);
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 140, i === 2 ? .026 : .017, 6, false),
      new THREE.MeshBasicMaterial({
        color: i === 2 ? 0x5E7F97 : 0xB4BAB6,
        transparent: true,
        opacity: i === 2 ? .9 : .85
      })
    );
    group.add(tube);
  });

  // 沿主轨迹运动的小球
  const mainPts = arcPoints(32, 16.4, .18);
  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(.12, 20, 16),
    new THREE.MeshBasicMaterial({ color: 0xD17A36, transparent: true, opacity: .95 })
  );
  group.add(ball);

  let t = 0;
  let last = performance.now();

  function isVisible() {
    const slide = canvas.closest('.slide');
    return slide && slide.classList.contains('is-active') && !document.hidden;
  }

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h || w > 4000 || h > 4000) return;
    const pr = renderer.getPixelRatio();
    if (canvas.width !== Math.round(w * pr) || canvas.height !== Math.round(h * pr)) {
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, .05);
    last = now;
    if (!isVisible()) return;

    resize();
    t += dt;

    camera.position.x = Math.sin(t * .09) * .45;
    camera.position.y = 2.1 + Math.sin(t * .07) * .1;
    camera.lookAt(0, .35, 0);

    const k = (t * .14) % 1;
    const idx = Math.min(mainPts.length - 1, Math.floor(k * mainPts.length));
    ball.position.copy(mainPts[idx]);
    ball.material.opacity = .95 * Math.min(1, Math.min(k, 1 - k) * 8);

    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
})();
