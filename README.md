# ESP32とWEBアプリの通信

WebブラウザからESP32を操作して7セグメントディスプレイの数値をカウントアップさせるプロジェクトです。

![アプリの動作](./images/Animation.gif)

## アーキテクチャと使用技術

このプロジェクトは、フロントエンド・バックエンド・ファームウェアの3層が独立したモノレポ構成になっています。

* **Frontend (`/frontend`)**: Next.js, Tailwind CSS
* **Backend (`/backend`)**: NestJS, Axios
* **Firmware (`/firmware`)**: ESP32, C++ (PlatformIO), WebServer



![マイコン](./images/boad.jpg)

## セットアップ
`firmware/include/secrets.h` を作成し、Wi-Fi情報を入力します。
```cpp
#pragma once
#define SECRET_WIFI_SSID "YOUR_WIFI_SSID"
#define SECRET_WIFI_PASSWORD "YOUR_WIFI_PASSWORD"
```

`backernd/.env`を作成し、PlatformIOで表示されるIPアドレスを入力
```
ESP32IP=xxx.xxx.x.x
```


## 起動コマンド
### Frontend
1. cd frontend / npm install
2．npm run dev
### Backend
1. cd backend / npm install
2．npm run start:dev
