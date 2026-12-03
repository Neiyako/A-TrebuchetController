/* ==========================================================
   navigation.js — 幻灯片与步骤状态机
   - 每页内 [data-step] 元素按序点亮；Space / → 先推进步骤，再翻页
   - ← 回退步骤；Home / End 跳转；F 全屏；N 备注；Esc 由浏览器退出全屏
   ========================================================== */
(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  const maxStep = slides.map(s => {
    const steps = Array.from(s.querySelectorAll('[data-step]')).map(e => +e.dataset.step);
    return steps.length ? Math.max(...steps) : 0;
  });

  let idx = 0;
  let step = 0;

  const $ = id => document.getElementById(id);
  const pageNo = $('pageNo');
  const pageTitle = $('pageTitle');
  const progress = $('progressFill');
  const hud = document.querySelector('.hud');
  const notesPanel = $('notesPanel');
  const notesText = $('notesText');

  let hudTimer = null;

  function render() {
    slides.forEach((s, i) => {
      const cur = i === idx;
      s.classList.toggle('is-active', cur);
      s.classList.toggle('is-past', i < idx);
      s.querySelectorAll('[data-step]').forEach(e => {
        const n = +e.dataset.step;
        e.classList.toggle('is-on', cur ? n <= step : i < idx);
      });
    });

    const pad = n => String(n).padStart(2, '0');
    pageNo.textContent = `${pad(idx + 1)} / ${pad(total)}`;
    pageTitle.textContent = slides[idx].dataset.title || '';
    progress.style.width = `${((idx + 1) / total) * 100}%`;

    const note = slides[idx].querySelector('.notes');
    notesText.textContent = note ? note.textContent.trim() : '';

    if (window.Anim && Anim.onStep) Anim.onStep(slides[idx], step, idx);
    history.replaceState(null, '', `#${idx + 1}`);
  }

  function goTo(i, s) {
    idx = Math.max(0, Math.min(total - 1, i));
    // 默认进入即点亮第 1 步；指定步骤时按指定值
    step = s === undefined ? Math.min(1, maxStep[idx]) : Math.min(s, maxStep[idx]);
    render();
  }

  function next() {
    if (step < maxStep[idx]) { step++; render(); return; }
    if (idx < total - 1) { idx++; step = Math.min(1, maxStep[idx]); render(); }
  }

  function prev() {
    if (step > Math.min(1, maxStep[idx])) { step--; render(); return; }
    if (idx > 0) { idx--; step = maxStep[idx]; render(); }
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen && document.exitFullscreen();
    }
  }

  function flashHud() {
    hud.classList.add('show');
    clearTimeout(hudTimer);
    hudTimer = setTimeout(() => hud.classList.remove('show'), 2200);
  }

  document.addEventListener('keydown', e => {
    const inVideo = e.target && e.target.tagName === 'VIDEO';
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
      case 'PageDown':
        e.preventDefault(); next(); break;
      case ' ':
        if (inVideo) return;
        e.preventDefault(); next(); break;
      case 'ArrowLeft':
      case 'ArrowUp':
      case 'PageUp':
        e.preventDefault(); prev(); break;
      case 'Home':
        e.preventDefault(); goTo(0); break;
      case 'End':
        e.preventDefault(); goTo(total - 1, maxStep[total - 1]); break;
      case 'f':
      case 'F':
        toggleFullscreen(); break;
      case 'n':
      case 'N':
        notesPanel.hidden = !notesPanel.hidden; break;
      default:
        return;
    }
    flashHud();
  });

  document.addEventListener('mousemove', flashHud);

  // 支持 #页码 直接跳转
  const fromHash = parseInt(location.hash.slice(1), 10);
  const start = Number.isFinite(fromHash) ? Math.max(0, Math.min(total - 1, fromHash - 1)) : 0;

  window.Nav = { goTo, next, prev, get index() { return idx; }, get step() { return step; }, total };

  goTo(start);
  flashHud();
})();
