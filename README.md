# TrebuchetController

Arduino Uno R3 投石车控制系统。

## 最终版（2026-12-03）

整机实测使用的控制固件与接线以以下两份为准：

- 控制固件：[firmware/TrebuchetController_Final](firmware/TrebuchetController_Final/TrebuchetController_Final.ino) —— 三发自动循环，D7 投球 / D8 蓄力 / D9 卡扣，A0 模拟红外
- 接线标准：[docs/Final_Wiring_Standard.md](docs/Final_Wiring_Standard.md)（v4.0）
- 答辩演示：[presentation/index.html](presentation/index.html)（离线运行，操作见 [presentation/README.md](presentation/README.md)）

> v3.1 接口基线与仓库根目录的 v0.1 固件为早期监测骨架，引脚分配（D5 / D6 / D9、D2 数字红外）已被最终版取代，保留作历史记录。

## 早期固件（v0.1）

仓库根目录的 `TrebuchetController.ino` 与 `src/` 为 v0.1：只做红外监测、状态机与软件故障锁定，不驱动舵机。

## 文档

- [最终接线标准](docs/Final_Wiring_Standard.md)：最终版引脚、拓展版位置、供电与上电检查
- [接口与接线规范](docs/TrebuchetController_Interface_Wiring_Spec.md)：v3.1 历史基线（引脚分配已过时）
- 安全底线：软件停止不等于硬件断电；舵机必须使用独立电源和实体急停

## 接口基线（v3.1，已过时）

当前硬件：2× SG90 9g、1× MG995、1× HW-870、1× Sensor Shield V5.0 **拓展版**（数字 3 针排 + 模拟/IIC/POWER/无线扩展口）。

| 功能 | Uno | V5.0 拓展版位置（按照片方向） | 接法 | 状态 |
|---|---|---|---|---|
| HW-870 | D2 | 第 4 组第 2 列 | VCC→V，GND→G，OUT→S | 已实现 |
| 测试按钮 | D3 | 第 4 组第 1 列 | S/G；V 不接 | 预留 |
| 复位按钮 | D4 | 第 3 组第 4 列 | S/G；V 不接 | 预留 |
| MG995 | D5 | 第 3 组第 3 列 | S/G；V 不接，电源外接 | 预留 |
| SG90 #1 | D6 | 第 3 组第 2 列 | S/G；V 不接，电源外接 | 预留 |
| SG90 #2 | D9 | 第 2 组第 3 列 | S/G；V 不接，电源外接 | 预留 |
| 绿色 LED | D10 | 第 2 组第 2 列 | S 经 330Ω 到阳极，G 到阴极 | 预留 |
| 黄色 LED | D11 | 第 2 组第 1 列 | S 经 330Ω 到阳极，G 到阴极 | 预留 |
| 红色 LED | D12 | 第 1 组第 4 列 | S 经 330Ω 到阳极，G 到阴极 | 预留 |
| 板载故障 LED | D13 | 第 1 组第 3 列 | 板上 13 指示灯与 D13 并联 | 已实现 |

组内列顺序：

```text
第1组：AREF  GND  13  12
第2组：11    10   9   8
第3组：7     6    5   4
第4组：3     2    1   0
```

拓展版额外扩展口（v0.1 均未使用）：

| 扩展口 | 板面丝印 / 位置 | 规则 |
|---|---|---|
| 模拟排 | `A0–A5`，每列 G/V/S | 预留输入；A4/A5 与 IIC 口同网络 |
| IIC | `SCL SDA - +` | 与 A4/A5 并联，预留 |
| POWER 排 | `3V3 5V GND VIN` | 仅测量/小电流取电，不接舵机 |
| 无线/存储 | `URF 01+`、`APC220`、`SD+` | 不接；相关排针会占用 D0/D1 等串口脚 |
| 电源端子 | 蓝色 `GND VCC` + `SEL` 跳线 | 默认短接时 V 排针取 Uno 5V；不是舵机母线，不接 5V/10A |
| 板载按键/灯 | `RESET` 按钮、`PWR`、`13` 指示灯 | RESET 与 Uno 复位并联；13 灯随 D13 故障指示 |

- 每组三行从上到下 G/V/S；V 针是板载 5V，只给传感器/按钮/LED 小电流。
- 舵机只取 S/G，V 针不接；MG995 用独立 2 针电源，SG90 也走外部 5V 母线。
- HW-870 的模块针序常见 VCC/GND/OUT，不能直通硬插，必须 VCC→V、GND→G、OUT→S。
- 接口基线以规范文档第 3.1、6.7.5、6.7.6、7.1 节为准；改接口先改文档，再改 `config.h`。

## 供电

- 逻辑：USB 5V
- 舵机：独立 5V/10A 开关电源（默认；6V/10A 可选）；共地，不接 Uno 5V
- 保险丝：7.5A 慢断；母线 16AWG，MG995 18AWG，SG90 20–22AWG
- 急停：NC 自锁，切舵机电源正极，不由 Uno 控制
- 拓展版蓝色 `GND/VCC` 端子与 `SEL` 跳线保持默认（短接、V 排针取 Uno 5V），不是舵机母线，不要接 5V/10A

## 构建

需要 Arduino CLI 和 `arduino:avr` core：

```bash
arduino-cli compile --fqbn arduino:avr:uno .
```

输出到 `build/`：

```bash
arduino-cli compile --fqbn arduino:avr:uno --output-dir build .
```

当前编译结果：3544 B Flash（10%）、257 B RAM（12%）。

## 上传与串口

把 `/dev/tty.usbserial-XXXX` 换成实际端口：

```bash
arduino-cli upload -p /dev/tty.usbserial-XXXX --fqbn arduino:avr:uno .
arduino-cli monitor -p /dev/tty.usbserial-XXXX -c baudrate=115200
```

串口命令：

- `t`：切换测试模式
- `f`：注入测试故障
- `r`：复位故障（要求红外输入稳定）
- `?`：显示帮助

## 当前限制

- 不驱动舵机，不产生 PWM；舵机接口只完成设计预留
- 硬件已确认型号，但尚未接线实测；MG995 克隆的堵转电流必须实测
- 没有硬件急停、看门狗、传感器断线检测
- v0.1 的软件故障锁定不能替代实体断电
