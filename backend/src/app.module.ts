import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Esp32Module } from './esp32/esp32.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [Esp32Module, ConfigModule.forRoot()],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
