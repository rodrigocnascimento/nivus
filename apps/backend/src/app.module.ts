import { Module } from '@nestjs/common'
import { ConfigModule } from './core/config/config.module'
import { LoggerModule } from './core/logger/logger.module'
import { HealthModule } from './modules/health/health.module'
import { AuthModule } from './modules/auth/auth.module'
import { UsersModule } from './modules/users/users.module'

@Module({
  imports: [
    ConfigModule,
    LoggerModule,
    HealthModule,
    AuthModule,
    UsersModule,
  ],
})
export class AppModule {}

