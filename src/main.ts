import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, VersioningType } from '@nestjs/common';

import 'dotenv/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // THIS ENABLES AUTOMATIC DTO VALIDATION
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,      // strips any properties that do NOT exist in DTO
      forbidNonWhitelisted: true, // throw error if unknown properties exist
      transform: true,      // automatically transform payloads into DTO classes
    }),
  )

  
  const config = new DocumentBuilder()
    .setTitle('Posts api')
    .setDescription('The posts API description')
    .setVersion('1.0')
    .addTag('posts')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, documentFactory);


  app.enableVersioning({
  type: VersioningType.URI,
  defaultVersion: '1'
});

  await app.listen(process.env.PORT!);
}
bootstrap();