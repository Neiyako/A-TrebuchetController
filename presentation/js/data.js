/* ==========================================================
   data.js — 实测数据入口（离线可用，无需网络或 fetch）
   原则：未实测的数值保持 null，页面会显示“待录入”，不得用推测填充。
   录入格式：
     validation.runs:  [{ label: "第1次", value: 12.3 }, ...]
     validationUnit:   "单位，例如 ms / 次 / N"
     optimization.xxx: { before: "...", after: "...", unit: "..." }
   ========================================================== */
window.PRESENTATION_DATA = {
  // 红外标定：来自最终固件注释中的实测记录（空场约 20，有球约 17，阈值 ≤18）
  ir: { empty: 20, ball: 17, threshold: 18 },

  // 上膛段重复性等实测序列；暂无数据
  validationUnit: "待定",
  validation: {
    runs: []
  },

  // 工程优化前后对比；暂无数据
  optimization: {
    mg:    null,
    v5:    null,
    mech:  null,
    ir:    null
  }
};
