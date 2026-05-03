import type { Notificacion } from './notificacion.entity';

export const NOTIFICACIONES_PORT = 'NOTIFICACIONES_PORT';

export interface INotificacionesPort {
  obtenerTodas(): Notificacion[];
  marcarLeida(id: number): Notificacion | null;
  marcarTodasLeidas(): void;
  agregar(notif: Omit<Notificacion, 'id' | 'leida' | 'fechaHora'>): Notificacion;
}
