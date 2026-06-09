import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class Esp32Service {
  constructor(private readonly httpService: HttpService) {}
  async incrementCounter() {
    const esp32Url = `http://${process.env.ESP32IP}/increment`;

    try {
      await lastValueFrom(this.httpService.post(esp32Url, {}));
      return {
        success: true,
        message: 'incrementerd!',
      };
    } catch {
      return {
        success: false,
        message: 'Faild',
      };
    }
  }
}
