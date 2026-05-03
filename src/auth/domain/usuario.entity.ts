export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  password: string;
  rol: 'CIUDADANO' | 'OPERADOR';
  fechaRegistro: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegistroDto {
  nombre: string;
  email: string;
  password: string;
  rol?: 'CIUDADANO' | 'OPERADOR';
}

export interface AuthResponse {
  token: string;
  usuario: { id: number; nombre: string; email: string; rol: string };
}
