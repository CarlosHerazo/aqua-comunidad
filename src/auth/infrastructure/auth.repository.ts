import { Injectable } from '@nestjs/common';
import type { IAuthPort } from '../domain/auth.port';
import type { AuthResponse, LoginDto, RegistroDto, Usuario } from '../domain/usuario.entity';
import { randomBytes } from 'crypto';

@Injectable()
export class AuthRepository implements IAuthPort {
  private usuarios: Usuario[] = [
    {
      id: 1,
      nombre: 'Operador Principal',
      email: 'operador@aquacomunidad.co',
      password: 'operador123',
      rol: 'OPERADOR',
      fechaRegistro: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 2,
      nombre: 'María García',
      email: 'maria@gmail.com',
      password: 'ciudadano123',
      rol: 'CIUDADANO',
      fechaRegistro: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  private tokens = new Map<string, number>();
  private nextId = 3;

  private generarToken(usuarioId: number): string {
    const token = randomBytes(24).toString('hex');
    this.tokens.set(token, usuarioId);
    return token;
  }

  private toPublico(u: Usuario) {
    return { id: u.id, nombre: u.nombre, email: u.email, rol: u.rol };
  }

  login(dto: LoginDto): AuthResponse | null {
    const usuario = this.usuarios.find(
      u => u.email === dto.email && u.password === dto.password,
    );
    if (!usuario) return null;
    return { token: this.generarToken(usuario.id), usuario: this.toPublico(usuario) };
  }

  registro(dto: RegistroDto): AuthResponse {
    const nuevo: Usuario = {
      id: this.nextId++,
      nombre: dto.nombre,
      email: dto.email,
      password: dto.password,
      rol: dto.rol ?? 'CIUDADANO',
      fechaRegistro: new Date().toISOString(),
    };
    this.usuarios.push(nuevo);
    return { token: this.generarToken(nuevo.id), usuario: this.toPublico(nuevo) };
  }

  verificarToken(token: string): Usuario | null {
    const id = this.tokens.get(token);
    if (!id) return null;
    return this.usuarios.find(u => u.id === id) ?? null;
  }
}
