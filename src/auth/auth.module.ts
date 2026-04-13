import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './services/auth.service';
import { UsersModule } from '../users/users.module';

import { LocalStrategy } from './strategies/local.strategy';
import { JwtStrategy } from './strategies/jwt.strategy';
import { PassportModule } from '@nestjs/passport';

import { AuthController } from './controllers/auth.controller';
import { ConfigService } from '@nestjs/config';
import { Env } from 'src/env.model';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    /*
    JwtModule.register({
      secret: 'my-secret-key', // Cambia esto por una clave secreta más segura en producción
      signOptions: { expiresIn: '6d' },
    }),
    */
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService<Env>) => ({
        secret: configService.get('JWT_SECRET', { infer: true }),
        signOptions: { expiresIn: '6d' },
      }),
    }),
  ],
  providers: [AuthService, LocalStrategy, JwtStrategy],
  controllers: [AuthController],
})
export class AuthModule {}
