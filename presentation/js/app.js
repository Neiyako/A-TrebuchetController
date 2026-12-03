/* ==========================================================
   app.js — 画布等比缩放（1920×1080 基准）
   ========================================================== */
(function () {
  const deck = document.getElementById('deck');
  const W = 1920;
  const H = 1080;

  function fit() {
    const s = Math.min(window.innerWidth / W, window.innerHeight / H);
    deck.style.transform = `translate(-50%, -50%) scale(${s})`;
  }

  window.addEventListener('resize', fit);
  fit();
})();
