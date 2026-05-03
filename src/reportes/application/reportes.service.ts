import { Inject, Injectable } from '@nestjs/common';
import { REPORTES_PORT, type IReportesPort } from '../domain/reportes.port';
import type { ActualizarReporteDto, CrearReporteDto } from '../domain/reporte.entity';

@Injectable()
export class ReportesService {
  constructor(@Inject(REPORTES_PORT) private readonly reportesPort: IReportesPort) {}

  getAll() {
    return this.reportesPort.obtenerTodos();
  }

  getPorId(id: number) {
    return this.reportesPort.obtenerPorId(id);
  }

  crear(dto: CrearReporteDto) {
    return this.reportesPort.crear(dto);
  }

  actualizar(id: number, dto: ActualizarReporteDto) {
    return this.reportesPort.actualizar(id, dto);
  }
}
