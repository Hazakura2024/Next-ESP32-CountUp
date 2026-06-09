#include <Arduino.h>
#include <WiFi.h>
#include <WebServer.h>

#include "secrets.h"

const char* ssid = SECRET_WIFI_SSID;
const char* password = SECRET_WIFI_PASSWORD;

WebServer server(80);

int currentCount = 0;


// セグメントライトの表示部分

#define LED_BUILTIN  12
int pins[7] = {13,14,27,26,25,33,32};

int numberPins[10][7] = {
  {1,1,1,1,1,1,0},
  {0,1,1,0,0,0,0},
  {1,1,0,1,1,0,1},
  {1,1,1,1,0,0,1},
  {0,1,1,0,0,1,1},
  {1,0,1,1,0,1,1},
  {1,0,1,1,1,1,1},
  {1,1,1,0,0,0,0},
  {1,1,1,1,1,1,1},
  {1,1,1,1,0,1,1},
};

int HighOrLow[2] = {HIGH, LOW};

void update7Segment(int num) {
    for (int i = 0; i < 7; i++) {
    digitalWrite(pins[i], HighOrLow[numberPins[num][i]]);
  }
}

void setup() {
  // put your setup code here, to run once:
    for (int i = 0; i < 7; i++) {
    pinMode(pins[i], OUTPUT);
    digitalWrite(pins[i], HIGH);
  }

  Serial.begin(115200);

  // Wifi接続
  WiFi.begin(ssid, password);

  // 接続中は...を表示していく
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.print("\nESP32 IP: ");
  Serial.println(WiFi.localIP());

  // エンドポイントの定義
  server.on("/increment", HTTP_POST, []() {
    currentCount++;
    if (currentCount > 9) currentCount = 0;
    
  // 画面の更新
  update7Segment(currentCount);
    
  server.send(200, "text/plain", "Current: " + String(currentCount));

  });

  server.begin();
  Serial.println("HTTP sever Started");
}

void loop() {
  // put your main code here, to run repeatedly:
  server.handleClient();
}

