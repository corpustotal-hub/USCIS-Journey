import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Set global API versioning prefix
  app.setGlobalPrefix('v1');
  
  // Enable CORS matching authorized domain origins
  app.enableCors({
    origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
    credentials: true,
  });
  
  const port = process.env.PORT || 4000;
  await app.listen(port);
  console.log(`Core backend API running on: http://localhost:${port}/v1`);
}
bootstrap();
