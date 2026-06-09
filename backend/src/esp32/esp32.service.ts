import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class Esp32Service {
  constructor(private readonly httpService: HttpService) {}
  async incrementCounter() {
    const esp32Url = 'http://192.168.40.151/increment';

    try {
      const response = await lastValueFrom(this.httpService.post(esp32Url, {}));
      return {
        success: true,
        message: 'incrementerd!',
        esp32Response: !response.data,
      };
    } catch {
      return {
        success: false,
        message: 'Faild',
      };
    }
  }
}
