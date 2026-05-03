import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: '*' });
  app.setGlobalPrefix('api');
  await app.listen(3001);
  console.log('AquaComunidad API corriendo en http://localhost:3001/api');
  console.log('WebSocket disponible en ws://localhost:3001/ws');
}
bootstrap();
