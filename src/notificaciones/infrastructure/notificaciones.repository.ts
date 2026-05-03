import { Injectable } from '@nestjs/common';
import type { INotificacionesPort } from '../domain/notificaciones.port';
import type { Notificacion } from '../domain/notificacion.entity';

@Injectable()
export class NotificacionesRepository implements INotificacionesPort {
  private notificaciones: Notificacion[] = [
    {
      id: 1, tipo: 'ALERTA', leida: false,
      titulo: 'Nivel crítico detectado',
      mensaje: 'El tanque TANQ-005 (Industrial) está al 18% de capacidad',
      fechaHora: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      referencia: { tipo: 'tanque', id: 'TANQ-005' },
    },
    {
      id: 2, tipo: 'REPORTE', leida: false,
      titulo: 'Nuevo reporte recibido',
      mensaje: 'María G. reportó "Sin suministro" en Barrio La Fe',
      fechaHora: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
      referencia: { tipo: 'reporte', id: 1 },
    },
    {
      id: 3, tipo: 'MANTENIMIENTO', leida: false,
      titulo: 'Mantenimiento programado',
      mensaje: 'TANQ-005 tiene mantenimiento programado en 2 días',
      fechaHora: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      referencia: { tipo: 'tanque', id: 'TANQ-005' },
    },
    {
      id: 4, tipo: 'ALERTA', leida: true,
      titulo: 'Turbidez elevada',
      mensaje: 'Turbidez en sector Norte supera el umbral de 5 NTU',
      fechaHora: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      referencia: { tipo: 'alerta', id: 1 },
    },
    {
      id: 5, tipo: 'SISTEMA', leida: true,
      titulo: 'Sistema actualizado',
      mensaje: 'AquaComunidad v2.0 — nuevas funciones disponibles',
      fechaHora: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  private nextId = 6;

  obtenerTodas(): Notificacion[] {
    return [...this.notificaciones].sort(
      (a, b) => new Date(b.fechaHora).getTime() - new Date(a.fechaHora).getTime(),
    );
  }

  marcarLeida(id: number): Notificacion | null {
    const n = this.notificaciones.find(n => n.id === id);
    if (!n) return null;
    n.leida = true;
    return n;
  }

  marcarTodasLeidas(): void {
    this.notificaciones.forEach(n => (n.leida = true));
  }

  agregar(notif: Omit<Notificacion, 'id' | 'leida' | 'fechaHora'>): Notificacion {
    const nueva: Notificacion = {
      id: this.nextId++,
      leida: false,
      fechaHora: new Date().toISOString(),
      ...notif,
    };
    this.notificaciones.unshift(nueva);
    return nueva;
  }
}
