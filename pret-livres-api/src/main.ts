import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe, Logger, ValidationError } from '@nestjs/common';
import { GlobalExceptionFilter } from './common/exception/filters/global-exception.filter';
import { ResultInterceptor } from './common/exception/interceptors/result.interceptor';
import { ValidationException } from './common/exception/validation.exception';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  app.enableCors();
  
  app.useGlobalPipes(
    new ValidationPipe({
      exceptionFactory: (validationErrors: ValidationError[] = []) => 
        new ValidationException(validationErrors),
    }),
  );
  
  app.useGlobalFilters(new GlobalExceptionFilter());
  app.useGlobalInterceptors(new ResultInterceptor());

  const config = new DocumentBuilder()
    .setTitle('Pret-livres API')
    .setDescription('API de prêt de livres')
    .setVersion('1.0')
    .addBearerAuth(
      { 
        type: 'http', 
        scheme: 'bearer', 
        bearerFormat: 'JWT', 
        in: 'header' 
      }, 
      'access-token'
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

    await app.listen(3000); 

  const logger = new Logger('Bootstrap');
  logger.log(`✅ Application lancée sur: http://localhost:3000/api`);
  logger.log(`📚 Documentation Swagger: http://localhost:3000/docs`);
}

bootstrap();