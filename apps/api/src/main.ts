import "./instrument"
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from 'nestjs-pino';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    rawBody: true,
    bufferLogs: true 
  });
  app.useLogger(app.get(Logger));
  await app.listen(process.env.PORT ?? 3004);
}
bootstrap();
