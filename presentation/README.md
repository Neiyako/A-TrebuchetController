# 投石车控制系统 · 答辩演示

基于 Arduino Uno 的投石车自动控制系统答辩演示。纯 HTML / CSS / JavaScript，无外部依赖，可离线运行。

## 运行

直接双击 `index.html` 即可在浏览器中打开（Chrome / Safari / Edge）。

也可以用本地服务器打开（避免部分浏览器对 `file://` 视频的限制）：

```bash
cd presentation
python3 -m http.server 8765
```

然后访问 `http://localhost:8765`。

## 操作

| 按键 | 功能 |
|---|---|
| `→` / `Space` / `↓` / `PageDown` | 下一步（先逐步点亮本页内容，再翻页） |
| `←` / `↑` / `PageUp` | 上一步 / 上一页 |
| `Home` / `End` | 第一页 / 最后一页 |
| `F` | 进入或退出全屏 |
| `Esc` | 退出全屏（浏览器原生） |
| `N` | 显示或隐藏演讲者备注 |

页面以 1920×1080 为基准画布，按视口等比缩放（16:9，上下或左右留边）。

## 目录

```text
presentation/
├── index.html          14 页内容与结构
├── css/
│   ├── global.css      画布、舞台、翻页与步骤动画基础、HUD
│   ├── typography.css  字体层级与 SVG 文字样式
│   └── slides.css      每页的独立构图（绝对定位于 1920×1080 网格）
├── js/
│   ├── data.js         实测数据入口（未测的保持 null，显示“待录入”）
│   ├── navigation.js   翻页、步骤、快捷键、备注
│   ├── animations.js   时间轨推进、实测柱状图、视频缺失占位
│   ├── three-scene.js  封面弹道背景动画（three.js）
│   └── app.js          画布缩放
├── vendor/
│   ├── three.min.js    three.js r160（本地副本，MIT，离线可用）
│   └── LICENSE-three.txt
└── assets/
    ├── images/         计划书图片（model_a–d.png、校徽、校名）
    ├── videos/         放置 run.mp4（目前缺失）
    ├── diagrams/       预留给自制示意图（目前为内联 SVG）
    └── fonts/          预留（使用 macOS 系统字体，无需额外字体）
```

## 素材清单

| 文件 | 内容 | 用途 | 性质 |
|---|---|---|---|
| `assets/images/real_device_land.jpg` | 整机实物，实验台俯拍（1707×1280 原图） | 封面主视觉、机械页 A、第 12 页视频海报 | **实物照片** |
| `assets/images/real_device_top.jpg` | 整机实物，俯视（1280×1707 原图） | 机械页 C（接线与传感器） | **实物照片** |
| `assets/images/model_a.png` … `model_d.png` | 击发机构 SolidWorks 渲染（计划书图 1） | 机械页 B / D 参考 | CAD 渲染，非实物 |
| `assets/images/jsu_emblem.jpeg`、`jsu_name.png` | 江苏大学校徽与校名 | 仅保留，未在页面中使用 | 官方素材 |
| `assets/videos/run.mp4` | 运行视频 | 第 12 页 | **缺失**，页面显示实拍海报 + 提示 |
| 实测数据 | 红外标定、上膛重复性、优化前后对比 | 第 9–11 页 | 仅红外两点，其余待补 |

## 录入实测数据

编辑 `js/data.js`：

```js
validationUnit: "ms",
validation: {
  runs: [{ label: "第1次", value: 12.3 }, { label: "第2次", value: 12.8 }]
},
optimization: {
  mg: { before: "……", after: "……", unit: "" }   // 其余字段同理
}
```

录入后刷新页面，第 11 页柱状图与第 10 页结果栏自动更新。未录入的数值保持 `null`，不会被页面替代为推测值。

## 依据版本（已定稿）

**演示以最终控制固件为准**（2026-12-03 确认）：

| 通道 | 功能 | 参数 |
|---|---|---|
| A0 | 红外传感器（模拟输入） | 空场约 20，有球约 17，阈值 ≤18，连续 300 ms 确认 |
| D7 | 投球舵机 | 角度 90° / 150°，摆动 800 ms、回位 600 ms |
| D8 | 蓄力舵机（连续旋转） | 1100 / 1500 / 1800 μs，蓄力 3000 ms、反转 1300 ms |
| D9 | 卡扣舵机 | 0° / 90°，动作 500 ms |
| — | 循环 | 三发，间隔 800 ms + 1000 ms，完成后停止 |

## 仓库对应文件

| 内容 | 位置 |
|---|---|
| 最终控制固件 | [`firmware/TrebuchetController_Final/TrebuchetController_Final.ino`](../firmware/TrebuchetController_Final/TrebuchetController_Final.ino) |
| 最终接线标准（v4.0） | [`docs/Final_Wiring_Standard.md`](../docs/Final_Wiring_Standard.md) |

演示中的引脚、角度、脉宽、时长均取自最终固件。红外传感器型号与拓展版实物列位在接线标准中已标注“待补”。

## 未完成与限制

- 第 9–11 页的数值仅有红外标定两点（空场约 20、有球约 17，来自固件注释）。其余均为“待实测”，不得作为结论宣读。
- 第 12 页运行视频缺失，当前以实拍海报与提示条替代。
- 舵机供电参数为规范设计值，未经实测。
- 封面背景的抛物线是 three.js 生成的装饰动画（不同发射角的弹道 + 一颗运动小球），不描述机构结构。
- 页面中的时长（800 ms、3000 ms 等）为固件设定值，不代表实测时间。
