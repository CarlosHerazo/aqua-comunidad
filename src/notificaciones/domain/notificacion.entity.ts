export type TipoNotificacion = 'ALERTA' | 'REPORTE' | 'MANTENIMIENTO' | 'SISTEMA';

export interface Notificacion {
  id: number;
  tipo: TipoNotificacion;
  titulo: string;
  mensaje: string;
  leida: boolean;
  fechaHora: string;
  referencia?: { tipo: 'reporte' | 'alerta' | 'tanque'; id: number | string };
}
