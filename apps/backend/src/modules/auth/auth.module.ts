import { Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { PassportModule } from '@nestjs/passport'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { AuthController } from './presentation/auth.controller'
import { JwtStrategy } from './infrastructure/strategies/jwt.strategy'
import { GoogleStrategy } from './infrastructure/strategies/google.strategy'
import { FacebookStrategy } from './infrastructure/strategies/facebook.strategy'
import { TwitterStrategy } from './infrastructure/strategies/twitter.strategy'

@Module({
  imports: [
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '1d' },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthController],
  providers: [JwtStrategy, GoogleStrategy, FacebookStrategy, TwitterStrategy],
  exports: [JwtModule, PassportModule],
})
export class AuthModule {}

