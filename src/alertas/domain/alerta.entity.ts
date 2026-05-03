export interface Alerta {
  id: number;
  tipo: 'OK' | 'ADVERTENCIA' | 'CRITICO';
  mensaje: string;
  nivel: 'INFO' | 'MEDIA' | 'ALTA';
  sector: string;
  fechaHora: string;
  lat: number;
  lon: number;
  tanqueId?: string;
}
