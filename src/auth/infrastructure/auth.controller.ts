import { Body, Controller, Get, Headers, Post, UnauthorizedException } from '@nestjs/common';
import { AuthService } from '../application/auth.service';
import type { LoginDto, RegistroDto } from '../domain/usuario.entity';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Post('registro')
  registro(@Body() dto: RegistroDto) {
    return this.authService.registro(dto);
  }

  @Get('perfil')
  perfil(@Headers('authorization') auth: string) {
    const token = auth?.replace('Bearer ', '');
    if (!token) throw new UnauthorizedException();
    const usuario = this.authService.verificarToken(token);
    if (!usuario) throw new UnauthorizedException('Token inválido');
    const { password: _, ...publico } = usuario;
    return publico;
  }
}
