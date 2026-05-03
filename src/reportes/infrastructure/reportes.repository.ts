import { Injectable } from '@nestjs/common';
import type { IReportesPort } from '../domain/reportes.port';
import type { ActualizarReporteDto, CrearReporteDto, Reporte } from '../domain/reporte.entity';

@Injectable()
export class ReportesRepository implements IReportesPort {
  private reportes: Reporte[] = [
    {
      id: 1, tipoIncidencia: 'Sin suministro', descripcion: 'Sin agua desde las 6am',
      sector: 'Barrio La Fe', nivelUrgencia: 'ALTA', estado: 'URGENTE',
      reportadoPor: 'María G.',
      fechaCreacion: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      historialEstados: [
        { estado: 'RECIBIDO', fechaHora: new Date(Date.now() - 70 * 60 * 1000).toISOString() },
        { estado: 'URGENTE',  fechaHora: new Date(Date.now() - 60 * 60 * 1000).toISOString(), operador: 'Operador Principal', nota: 'Escalado por prioridad alta' },
      ],
    },
    {
      id: 2, tipoIncidencia: 'Turbidez', descripcion: 'Agua turbia y con olor',
      sector: 'Centro', nivelUrgencia: 'MEDIA', estado: 'REVISANDO',
      reportadoPor: 'Juan P.',
      fechaCreacion: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      tecnicoAsignado: 'Carlos M.',
      historialEstados: [
        { estado: 'RECIBIDO',  fechaHora: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString() },
        { estado: 'REVISANDO', fechaHora: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), operador: 'Operador Principal', nota: 'Enviando técnico al sector' },
      ],
    },
    {
      id: 3, tipoIncidencia: 'Mal sabor', descripcion: 'Sabor metálico resuelto',
      sector: 'Sur', nivelUrgencia: 'BAJA', estado: 'RESUELTO',
      reportadoPor: 'Operador',
      fechaCreacion: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      notas: 'Se calibró el sistema de cloración. Sabor normalizado.',
      historialEstados: [
        { estado: 'RECIBIDO',  fechaHora: new Date(Date.now() - 26 * 60 * 60 * 1000).toISOString() },
        { estado: 'REVISANDO', fechaHora: new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString() },
        { estado: 'RESUELTO',  fechaHora: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), operador: 'Operador Principal', nota: 'Calibración de cloración exitosa' },
      ],
    },
  ];

  private nextId = 4;

  obtenerTodos(): Reporte[] {
    return this.reportes;
  }

  obtenerPorId(id: number): Reporte | null {
    return this.reportes.find(r => r.id === id) ?? null;
  }

  crear(dto: CrearReporteDto) {
    const nuevo: Reporte = {
      id: this.nextId++,
      tipoIncidencia: dto.tipoIncidencia,
      descripcion: dto.descripcion,
      sector: dto.sector,
      nivelUrgencia: dto.nivelUrgencia,
      estado: 'RECIBIDO',
      reportadoPor: dto.reportadoPor ?? 'Ciudadano',
      fechaCreacion: new Date().toISOString(),
      historialEstados: [{ estado: 'RECIBIDO', fechaHora: new Date().toISOString() }],
    };
    this.reportes.unshift(nuevo);
    return { id: nuevo.id, estado: 'RECIBIDO', fechaCreacion: nuevo.fechaCreacion, mensaje: 'Reporte registrado exitosamente' };
  }

  actualizar(id: number, dto: ActualizarReporteDto): Reporte | null {
    const reporte = this.reportes.find(r => r.id === id);
    if (!reporte) return null;

    if (dto.estado && dto.estado !== reporte.estado) {
      reporte.historialEstados = reporte.historialEstados ?? [];
      reporte.historialEstados.push({
        estado: dto.estado,
        fechaHora: new Date().toISOString(),
        operador: dto.operador,
        nota: dto.notas,
      });
      reporte.estado = dto.estado;
    }
    if (dto.tecnicoAsignado !== undefined) reporte.tecnicoAsignado = dto.tecnicoAsignado;
    if (dto.notas !== undefined) reporte.notas = dto.notas;

    return reporte;
  }
}
