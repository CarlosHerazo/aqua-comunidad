import type { ActualizarReporteDto, CrearReporteDto, Reporte } from './reporte.entity';

export const REPORTES_PORT = 'REPORTES_PORT';

export interface IReportesPort {
  obtenerTodos(): Reporte[];
  obtenerPorId(id: number): Reporte | null;
  crear(dto: CrearReporteDto): { id: number; estado: string; fechaCreacion: string; mensaje: string };
  actualizar(id: number, dto: ActualizarReporteDto): Reporte | null;
}
