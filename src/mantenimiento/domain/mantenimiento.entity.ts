export type TipoMantenimiento = 'LIMPIEZA' | 'CALIBRACION' | 'REPARACION' | 'REVISION' | 'REEMPLAZO';
export type EstadoMantenimiento = 'COMPLETADO' | 'PROGRAMADO' | 'EN_PROGRESO';

export interface RegistroMantenimiento {
  id: number;
  tanqueId: string;
  tipo: TipoMantenimiento;
  descripcion: string;
  tecnico: string;
  fechaHora: string;
  proximoMantenimiento?: string;
  estado: EstadoMantenimiento;
  observaciones?: string;
}

export interface CrearMantenimientoDto {
  tanqueId: string;
  tipo: TipoMantenimiento;
  descripcion: string;
  tecnico: string;
  proximoMantenimiento?: string;
  observaciones?: string;
}
