/*
 * TrebuchetController_Final — 投石车三发自动循环控制（最终实测版本）
 *
 * 硬件：Arduino Uno R3 + Sensor Shield V5.0 拓展版
 *   D7  投球舵机（180° 位置舵机）      90° 静止 / 150° 击打
 *   D8  蓄力舵机（MG995 连续旋转）     1100 μs 反向 / 1500 μs 停转 / 1800 μs 正向
 *   D9  卡扣舵机（180° 位置舵机）      0° 释放 / 90° 锁定
 *   A0  红外传感器（模拟输出）         空场约 20 / 有球约 17 / 阈值 ≤18
 *
 * 流程：投球摆臂 → 等球到位（≤18 连续 300 ms，最长 8 s）→ 卡扣打开 → 蓄力
 *       → 卡扣锁定 → 反向释放 → 间隔 → 下一发；三发后停止。
 *
 * 说明：本文件为整机实测使用的控制固件，已取代仓库早期的 v0.1 监测骨架
 *       （TrebuchetController.ino + src/）。接线以 docs/Final_Wiring_Standard.md 为准。
 */

#include <Servo.h>

Servo sBall;    // D7 1号 投球 180°
Servo sCharge;  // D8 2号 蓄力 连续
Servo sLatch;   // D9 3号 卡子 180°

// ============ 角度 ============
const int BALL_REST  = 90;
const int BALL_THROW = 150;
const int LATCH_FREE = 0;
const int LATCH_LOCK = 90;

// ============ 2号脉宽 ============
const int CCW_US  = 1100;
const int CW_US   = 1800;
const int STOP_US = 1500;

// ============ 时间 ============
const unsigned long T_BALL_SWING = 800;
const unsigned long T_BALL_BACK  = 600;
const unsigned long T_LATCH_MOVE = 500;
const unsigned long T_CCW        = 3000;
const unsigned long T_CW         = 1300;
const unsigned long T_FIRE       = 800;
const unsigned long T_BETWEEN    = 1000;
const int REPEAT = 3;

// ============ 红外（实测：空载20 有球17）============
const int IR_PIN = A0;
const int IR_BALL_THRESHOLD = 18;        // A0 <= 18 判为球到位
const int IR_SAMPLES = 8;                // 每次取8次平均
const unsigned long IR_CONFIRM_MS = 300; // 需连续确认300ms，防误判
const unsigned long IR_WAIT_MS = 8000;   // 等球最长时间

int readIR(){
  long sum = 0;
  for (int i = 0; i < IR_SAMPLES; i++){ sum += analogRead(IR_PIN); delay(2); }
  return (int)(sum / IR_SAMPLES);
}

bool ballInPlace(){ return readIR() <= IR_BALL_THRESHOLD; }

bool waitForBall(unsigned long timeout){
  unsigned long t0 = millis();
  unsigned long okSince = 0;
  while (millis() - t0 < timeout){
    int v = readIR();
    if (v <= IR_BALL_THRESHOLD){
      if (okSince == 0) okSince = millis();
      if (millis() - okSince >= IR_CONFIRM_MS) return true;
    } else {
      okSince = 0;
    }
    delay(10);
  }
  return false;
}

void latch(int a){ sLatch.write(a); delay(T_LATCH_MOVE); }
void chargeRun(int us, unsigned long ms){ sCharge.writeMicroseconds(us); delay(ms); sCharge.writeMicroseconds(STOP_US); }

void setup(){
  Serial.begin(9600);
  sBall.attach(7);
  sCharge.attach(8, 500, 2500);
  sLatch.attach(9);
  sBall.write(BALL_REST);
  sLatch.write(LATCH_FREE);
  sCharge.writeMicroseconds(STOP_US);
  delay(1000);
  Serial.println(F("=== 三发起射(红外距离) ready ==="));
  Serial.print(F("空场A0=")); Serial.println(readIR());  // 开机自检, 应为~20
}

void loop(){
  for (int i = 1; i <= REPEAT; i++){
    Serial.print(F("第 ")); Serial.print(i); Serial.println(F(" 发"));

    sBall.write(BALL_THROW);
    delay(T_BALL_SWING);
    sBall.write(BALL_REST);
    delay(T_BALL_BACK);

    Serial.print(F("等球... A0=")); Serial.println(readIR());
    if (!waitForBall(IR_WAIT_MS)){
      Serial.println(F("!! 未检测到球到位, 跳过本发"));
      continue;
    }
    Serial.println(F("球已到位, 开始蓄力"));

    latch(LATCH_FREE);
    chargeRun(CCW_US, T_CCW);
    latch(LATCH_LOCK);
    chargeRun(CW_US, T_CW);
    latch(LATCH_FREE);
    delay(T_FIRE);
    delay(T_BETWEEN);
  }
  Serial.println(F("三轮完成"));
  while (true) delay(1000);
}
