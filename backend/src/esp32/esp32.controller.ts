import { Controller, Post } from '@nestjs/common';
import { Esp32Service } from './esp32.service';

@Controller('esp32')
export class Esp32Controller {
  constructor(private readonly esp32Service: Esp32Service) {}

  @Post('increment')
  async incrementCounter() {
    return this.esp32Service.incrementCounter();
  }
}
