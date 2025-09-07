import { plainToInstance, Transform } from 'class-transformer'
import { IsString, IsOptional, IsNumber, validateSync } from 'class-validator'

export class EnvironmentVariables {
  @IsNumber()
  @Transform(({ value }) => parseInt(value, 10))
  PORT = 8081

  @IsString()
  DATABASE_URL: string

  @IsString()
  @IsOptional()
  JWT_SECRET = 'your-jwt-secret-here'

  @IsString()
  @IsOptional()
  GOOGLE_CLIENT_ID = 'your-google-client-id'

  @IsString()
  @IsOptional()
  GOOGLE_CLIENT_SECRET = 'your-google-client-secret'

  @IsString()
  @IsOptional()
  FACEBOOK_CLIENT_ID = 'your-facebook-client-id'

  @IsString()
  @IsOptional()
  FACEBOOK_CLIENT_SECRET = 'your-facebook-client-secret'

  @IsString()
  @IsOptional()
  TWITTER_CLIENT_ID = 'your-twitter-client-id'

  @IsString()
  @IsOptional()
  TWITTER_CLIENT_SECRET = 'your-twitter-client-secret'
}

export function validate(config: Record<string, unknown>) {
  const validatedConfig = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  })
  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  })

  if (errors.length > 0) {
    throw new Error(errors.toString())
  }
  return validatedConfig
}

