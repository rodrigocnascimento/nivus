import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  )

  // CORS configuration
  app.enableCors({
    origin: ['http://localhost:8082', 'http://localhost:3000'],
    credentials: true,
  })

  const port = process.env.PORT || 8081
  await app.listen(port)
  
  console.log(`🚀 Backend rodando na porta ${port}`)
  console.log(`📊 Health check: http://localhost:${port}/health`)
}

bootstrap()

