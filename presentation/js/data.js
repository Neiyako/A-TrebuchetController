/* ==========================================================
   data.js — 实测数据（离线可用，无需网络或 fetch）
   原则：未测量的项保持 null / false，页面显示“未记录”，不得用推测填充。
   ========================================================== */
window.PRESENTATION_DATA = {
  // 红外标定：来自最终固件注释中的实测记录（空场约 20，有球约 17，阈值 ≤18）
  ir: { empty: 20, ball: 17, threshold: 18 },

  // 整机实测（2026-12-03）
  validation: {
    runs: 3,               // 完整运行次数
    secondsPerRun: 5,      // 单次运行耗时（s）
    shotsMin: 20,          // 成功率统计样本下限
    shotsMax: 30,          // 成功率统计样本上限
    failures: "2–3",       // 失败次数
    successRateMin: 90,    // 成功率下限（%）
    currentRecorded: false // MG995 堵转电流是否记录
  },

  // 工程优化前后对比：暂无
  optimization: { mg: null, v5: null, mech: null, ir: null }
};
