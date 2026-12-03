/* ==========================================================
   animations.js — 与步骤联动的工程动画与数据呈现
   - 工作原理时间轨：随步骤推进填充进度线
   - 实验验证：从 data.js 读取实测值绘制柱状图；无数据时保持“待录入”
   - 优化页：读取 data.js 的前后对比，填入“结果”栏
   - 视频缺失时显示占位提示
   ========================================================== */
(function () {
  const D = window.PRESENTATION_DATA || {};

  // ---------- 实验验证：柱状图 ----------
  const bars = document.getElementById('valBars');
  const empty = document.getElementById('valEmpty');
  const runs = (D.validation && D.validation.runs) || [];

  if (bars) {
    if (runs.length) {
      const max = Math.max(...runs.map(r => r.value)) || 1;
      runs.forEach((r, i) => {
        const b = document.createElement('div');
        b.className = 'bar';
        b.style.left = `${8 + i * (84 / runs.length)}%`;
        b.style.height = `${(r.value / max) * 100}%`;
        b.style.width = `${Math.max(14, 70 / runs.length)}px`;
        b.title = `${r.label}：${r.value} ${D.validationUnit || ''}`;
        bars.appendChild(b);
      });
      if (empty) empty.textContent = `单位：${D.validationUnit || '—'}；共 ${runs.length} 组数据。`;
    }
  }

  // ---------- 优化页：结果栏 ----------
  const opt = (D.optimization) || {};
  document.querySelectorAll('[data-field]').forEach(el => {
    const key = el.dataset.field.replace('opt-', '');
    const map = { mg: 'mg', '5v': 'v5', mech: 'mech', ir: 'ir' };
    const v = opt[map[key]];
    if (v && v.before !== undefined && v.after !== undefined) {
      el.textContent = `改良前 ${v.before} → 改良后 ${v.after}${v.unit ? ' ' + v.unit : ''}`;
      el.style.color = '';
    }
  });

  // ---------- 红外标定页：阈值在数据中变化时同步 ----------
  // （位置固定为 14–24 读数窗口；如需修改请同步 slides.css 与 index.html 的百分比）

  // ---------- 视频缺失占位 ----------
  const video = document.getElementById('runVideo');
  const missing = document.getElementById('videoMissing');
  if (video && missing) {
    video.addEventListener('error', () => missing.classList.add('show'));
    video.addEventListener('loadedmetadata', () => {
      missing.classList.remove('show');
      video.controls = true;   // 视频可用时才显示播放控件
    });
    // file:// 下缺失文件有时不触发 error，此处兜底检查
    if (video.networkState === 3) missing.classList.add('show');
  }

  // ---------- 步骤联动 ----------
  const railFill = document.querySelector('.rail-fill');
  const railStep = [0, 0.25, 0.5, 0.75, 1];

  function onStep(slide, step) {
    if (!slide) return;

    if (slide.classList.contains('s-principle') && railFill) {
      railFill.style.transform = `scaleX(${railStep[Math.min(step, 4)]})`;
    }

    if (slide.classList.contains('s-val') && bars) {
      bars.querySelectorAll('.bar').forEach(b => b.classList.toggle('is-on', step >= 3));
    }
  }

  window.Anim = { onStep };
})();
