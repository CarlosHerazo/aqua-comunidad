import type { AuthResponse, LoginDto, RegistroDto, Usuario } from './usuario.entity';

export const AUTH_PORT = 'AUTH_PORT';

export interface IAuthPort {
  login(dto: LoginDto): AuthResponse | null;
  registro(dto: RegistroDto): AuthResponse;
  verificarToken(token: string): Usuario | null;
}
