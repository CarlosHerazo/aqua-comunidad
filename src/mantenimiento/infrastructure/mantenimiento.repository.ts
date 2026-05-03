import { Injectable } from '@nestjs/common';
import type { IMantenimientoPort } from '../domain/mantenimiento.port';
import type { CrearMantenimientoDto, RegistroMantenimiento } from '../domain/mantenimiento.entity';

@Injectable()
export class MantenimientoRepository implements IMantenimientoPort {
  private registros: RegistroMantenimiento[] = [
    {
      id: 1, tanqueId: 'TANQ-001', tipo: 'LIMPIEZA',
      descripcion: 'Limpieza de filtros y revisión de tuberías',
      tecnico: 'Carlos M.', estado: 'COMPLETADO',
      fechaHora: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      proximoMantenimiento: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 2, tanqueId: 'TANQ-002', tipo: 'CALIBRACION',
      descripcion: 'Calibración de sensores pH y turbidez',
      tecnico: 'Ana L.', estado: 'COMPLETADO',
      fechaHora: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      proximoMantenimiento: new Date(Date.now() + 27 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 3, tanqueId: 'TANQ-003', tipo: 'REPARACION',
      descripcion: 'Reparación de válvula de entrada con fuga detectada',
      tecnico: 'Carlos M.', estado: 'COMPLETADO',
      fechaHora: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 4, tanqueId: 'TANQ-004', tipo: 'REVISION',
      descripcion: 'Revisión general de bomba principal y manómetros',
      tecnico: 'Luis P.', estado: 'COMPLETADO',
      fechaHora: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      proximoMantenimiento: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 5, tanqueId: 'TANQ-005', tipo: 'REEMPLAZO',
      descripcion: 'Reemplazo de sensor de oxígeno disuelto deteriorado',
      tecnico: 'Ana L.', estado: 'PROGRAMADO',
      fechaHora: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  private nextId = 6;

  obtenerPorTanque(tanqueId: string): RegistroMantenimiento[] {
    return this.registros
      .filter(r => r.tanqueId === tanqueId)
      .sort((a, b) => new Date(b.fechaHora).getTime() - new Date(a.fechaHora).getTime());
  }

  obtenerTodos(): RegistroMantenimiento[] {
    return [...this.registros].sort(
      (a, b) => new Date(b.fechaHora).getTime() - new Date(a.fechaHora).getTime(),
    );
  }

  crear(dto: CrearMantenimientoDto): RegistroMantenimiento {
    const nuevo: RegistroMantenimiento = {
      id: this.nextId++,
      ...dto,
      estado: 'COMPLETADO',
      fechaHora: new Date().toISOString(),
    };
    this.registros.unshift(nuevo);
    return nuevo;
  }
}
