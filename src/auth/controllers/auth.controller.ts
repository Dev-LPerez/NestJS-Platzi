import { Controller, UseGuards, Post, Req } from '@nestjs/common';
import type { Request } from 'express';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from '../services/auth.service';
import { User } from 'src/users/entitites/user.entity';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @UseGuards(AuthGuard('local')) // Proteger el endpoint con la estrategia local
  @Post('login') // Endpoint: POST /auth/login
  login(@Req() req: Request) {
    const user = req.user as User; // Obtener el usuario autenticado del request
    return {
      user,
      access_token: this.authService.generateToken(user), // Generar y devolver el token JWT utilizando el servicio de autenticación
    };
  }
}
