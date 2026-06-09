import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { Esp32Service } from './esp32.service';
import { Esp32Controller } from './esp32.controller';

@Module({
  imports: [HttpModule],
  controllers: [Esp32Controller],
  providers: [Esp32Service],
})
export class Esp32Module {}
