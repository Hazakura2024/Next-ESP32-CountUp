#include <Arduino.h>
#include <WiFi.h>
#include <WebServer.h>

const char* ssid = "";
const char* password = "";

WebServer sever(80);

int currentCount = 0;


// ライトの表示部分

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

void setup() {
  // put your setup code here, to run once:
    for (int i = 0; i < 7; i++) {
    pinMode(pins[i], OUTPUT);
    digitalWrite(pins[i], HIGH);
  }
}

void loop() {
  // put your main code here, to run repeatedly:


  // digitalWrite(pins[i], HighOrLow[numberPins[j][i]]);
}

