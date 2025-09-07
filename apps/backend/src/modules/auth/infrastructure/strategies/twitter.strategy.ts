import { Injectable } from '@nestjs/common'
import { PassportStrategy } from '@nestjs/passport'
import { Strategy } from 'passport-twitter'
import { ConfigService } from '@nestjs/config'

@Injectable()
export class TwitterStrategy extends PassportStrategy(Strategy, 'twitter') {
  constructor(private configService: ConfigService) {
    super({
      consumerKey: configService.get<string>('TWITTER_CLIENT_ID'),
      consumerSecret: configService.get<string>('TWITTER_CLIENT_SECRET'),
      callbackURL: '/auth/twitter/callback',
    })
  }

  async validate(
    token: string,
    tokenSecret: string,
    profile: any,
    done: (err: any, user: any, info?: any) => void,
  ): Promise<any> {
    // TODO: Implementar lógica real de autenticação Twitter
    const user = {
      id: profile.id,
      username: profile.username,
      displayName: profile.displayName,
      accessToken: token,
      tokenSecret,
    }
    done(null, user)
  }
}

