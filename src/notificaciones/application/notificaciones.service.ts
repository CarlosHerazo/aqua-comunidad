import { Inject, Injectable } from '@nestjs/common';
import { NOTIFICACIONES_PORT, type INotificacionesPort } from '../domain/notificaciones.port';
import type { Notificacion } from '../domain/notificacion.entity';

@Injectable()
export class NotificacionesService {
  constructor(@Inject(NOTIFICACIONES_PORT) private readonly port: INotificacionesPort) {}

  getTodas() {
    return this.port.obtenerTodas();
  }

  marcarLeida(id: number) {
    return this.port.marcarLeida(id);
  }

  marcarTodasLeidas() {
    this.port.marcarTodasLeidas();
    return { mensaje: 'Todas las notificaciones marcadas como leídas' };
  }

  agregar(notif: Omit<Notificacion, 'id' | 'leida' | 'fechaHora'>) {
    return this.port.agregar(notif);
  }
}
