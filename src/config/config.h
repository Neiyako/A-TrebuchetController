#pragma once
#include <Arduino.h>

namespace AppConfig {
constexpr uint8_t kInfraredPin = 2;  // HW-870 OUT

// HW-870 通常在检测到障碍时输出 LOW；仍须通过实际读数验证。
constexpr uint8_t kInfraredActiveLevel = LOW;

constexpr uint32_t kDebounceMs = 30;
constexpr uint32_t kReportIntervalMs = 500;

// 预留接口：v0.1 固件不读取按钮、不驱动 LED 与舵机。
constexpr uint8_t kTestButtonPin = 3;
constexpr uint8_t kResetButtonPin = 4;

// Sensor Shield V5.0 拓展版（Uno 3 针 G/V/S）：
// - 数字排 4 组×4 列，每列三行 G/V/S 上到下：
//   AREF GND 13 12 | 11 10 9 8 | 7 6 5 4 | 3 2 1 0
// - 另有模拟排 A0–A5、IIC 口、POWER 排、URF/APC220/SD+ 与 SEL/VCC 端子。
// - V 排针默认由 Uno 5V 供电（SEL 跳线短接），只给传感器小电流；
//   蓝色 GND/VCC 端子不是舵机母线，不得接 5V/10A。
// - 舵机只取 S/G，V 针不接；舵机电源走独立 5V/10A 母线（保险丝 + 急停）。
// - 接口基线通道：D5 = MG995，D6 = SG90 #1，D9 = SG90 #2；改动先更新规范文档。
constexpr uint8_t kServo1Pin = 5;
constexpr uint8_t kServo2Pin = 6;
constexpr uint8_t kServo3Pin = 9;

constexpr uint8_t kLedGreenPin = 10;
constexpr uint8_t kLedYellowPin = 11;
constexpr uint8_t kLedRedPin = 12;

// 板载 D13 LED 与扩展板 13 指示灯并联；v0.1 用作软件故障指示。
constexpr uint8_t kStatusLedPin = 13;

// 拓展版扩展口（v0.1 未使用）：模拟排 A0–A5 与 IIC 口同网络。
constexpr uint8_t kI2cSdaPin = A4;
constexpr uint8_t kI2cSclPin = A5;

constexpr uint8_t kButtonActiveLevel = LOW;
constexpr uint8_t kLedActiveLevel = HIGH;
constexpr uint32_t kButtonDebounceMs = 30;

constexpr uint16_t kServoMinPulseUs = 1000;
constexpr uint16_t kServoNeutralPulseUs = 1500;
constexpr uint16_t kServoMaxPulseUs = 2000;
}
