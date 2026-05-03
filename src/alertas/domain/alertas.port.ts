import type { Alerta } from './alerta.entity';

export const ALERTAS_PORT = 'ALERTAS_PORT';

export interface IAlertasPort {
  obtenerTodas(): Alerta[];
}
