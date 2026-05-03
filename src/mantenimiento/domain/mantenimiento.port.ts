import type { CrearMantenimientoDto, RegistroMantenimiento } from './mantenimiento.entity';

export const MANTENIMIENTO_PORT = 'MANTENIMIENTO_PORT';

export interface IMantenimientoPort {
  obtenerPorTanque(tanqueId: string): RegistroMantenimiento[];
  obtenerTodos(): RegistroMantenimiento[];
  crear(dto: CrearMantenimientoDto): RegistroMantenimiento;
}
