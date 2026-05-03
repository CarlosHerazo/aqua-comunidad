import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { AUTH_PORT, type IAuthPort } from '../domain/auth.port';
import type { LoginDto, RegistroDto } from '../domain/usuario.entity';

@Injectable()
export class AuthService {
  constructor(@Inject(AUTH_PORT) private readonly authPort: IAuthPort) {}

  login(dto: LoginDto) {
    const result = this.authPort.login(dto);
    if (!result) throw new UnauthorizedException('Credenciales inválidas');
    return result;
  }

  registro(dto: RegistroDto) {
    return this.authPort.registro(dto);
  }

  verificarToken(token: string) {
    return this.authPort.verificarToken(token);
  }
}
