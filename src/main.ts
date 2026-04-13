import { NestFactory, Reflector } from '@nestjs/core';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Eliminar propiedades no definidas en los DTOs
      forbidNonWhitelisted: true, // Lanzar una excepción si se reciben propiedades no definidas en los DTOs
      transform: true, // Habilitar transformación de tipos para los DTOs
      transformOptions: {
        enableImplicitConversion: true, // Permitir conversión implícita de tipos (por ejemplo, convertir strings a números)
      },
    }),
  ); // Habilitar validación global para los DTOs
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector))); // Habilitar serialización global para las entidades

  const config = new DocumentBuilder().setTitle('Blog example').setDescription('The Blog API description').setVersion('1.0').build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentFactory, {
    jsonDocumentUrl: 'swagger/json',
  });

  app.use(helmet());
  app.enableCors({
    origin: '*',
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
