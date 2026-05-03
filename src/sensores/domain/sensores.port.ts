import type { ComparativaTanque, EstadoSensores, InfoTanque, LecturaHistorial } from './sensores.entities';

export const SENSORES_PORT = 'SENSORES_PORT';

export interface ISensoresPort {
  obtenerTanques(): InfoTanque[];
  obtenerEstado(tanqueId?: string): EstadoSensores;
  obtenerHistorial(tanqueId?: string): LecturaHistorial[];
  obtenerComparativa(): ComparativaTanque[];
}
