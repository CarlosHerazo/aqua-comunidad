export interface HistorialEstado {
  estado: string;
  fechaHora: string;
  operador?: string;
  nota?: string;
}

export interface Reporte {
  id: number;
  tipoIncidencia: string;
  descripcion: string;
  sector: string;
  nivelUrgencia: 'BAJA' | 'MEDIA' | 'ALTA';
  estado: 'RECIBIDO' | 'REVISANDO' | 'URGENTE' | 'RESUELTO';
  reportadoPor: string;
  fechaCreacion: string;
  tecnicoAsignado?: string;
  notas?: string;
  historialEstados?: HistorialEstado[];
}

export interface CrearReporteDto {
  tipoIncidencia: string;
  descripcion: string;
  sector: string;
  nivelUrgencia: 'BAJA' | 'MEDIA' | 'ALTA';
  reportadoPor?: string;
}

export interface ActualizarReporteDto {
  estado?: 'RECIBIDO' | 'REVISANDO' | 'URGENTE' | 'RESUELTO';
  tecnicoAsignado?: string;
  notas?: string;
  operador?: string;
}
