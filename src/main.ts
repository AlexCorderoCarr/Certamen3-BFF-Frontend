import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  // Habilitar CORS para consumo desde el Frontend
  app.enableCors();

  // Puerto fijo 3000 (con fallback a variable de entorno)
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
