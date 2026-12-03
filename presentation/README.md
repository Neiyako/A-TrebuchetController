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
│   ├── animations.js   时间轨推进与数据填充
│   ├── three-scene.js  封面弹道背景动画（three.js）
│   └── app.js          画布缩放
├── vendor/
│   ├── three.min.js    three.js r160（本地副本，MIT，离线可用）
│   └── LICENSE-three.txt
└── assets/
    ├── images/         计划书图片（model_a–d.png、校徽、校名）
    ├── videos/         预留（当前未使用）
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
| 实测数据 | 红外标定、运行耗时、发射成功率 | 第 11 页 | 已填入 |

## 实测数据

数值集中在 `js/data.js`：

| 项 | 值 |
|---|---|
| 完整运行次数 | 3 次 |
| 单次运行耗时 | 约 5 s |
| 成功率统计样本 | 20–30 发 |
| 失败次数 | 2–3 次 |
| 成功率 | ≥90% |
| MG995 堵转电流 | 未记录 |

第 11 页右侧成功率区块与表格由这些数值渲染；第 9、10 页的扭矩与前后对比仍为空缺项。

## 未完成与限制

- 第 11 页数值来自整机实测：3 次运行、单次约 5 s、20–30 发、失败 2–3 次、成功率 ≥90%。
- 舵机供电参数为规范设计值，未经实测。
- 封面背景的抛物线是 three.js 生成的装饰动画（不同发射角的弹道 + 一颗运动小球），不描述机构结构。
- 页面中的时长（800 ms、3000 ms 等）为固件设定值，不代表实测时间。
