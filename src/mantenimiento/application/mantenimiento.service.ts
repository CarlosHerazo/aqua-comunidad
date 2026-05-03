import { Inject, Injectable } from '@nestjs/common';
import { MANTENIMIENTO_PORT, type IMantenimientoPort } from '../domain/mantenimiento.port';
import type { CrearMantenimientoDto } from '../domain/mantenimiento.entity';

@Injectable()
export class MantenimientoService {
  constructor(@Inject(MANTENIMIENTO_PORT) private readonly port: IMantenimientoPort) {}

  getPorTanque(tanqueId: string) {
    return this.port.obtenerPorTanque(tanqueId);
  }

  getTodos() {
    return this.port.obtenerTodos();
  }

  crear(dto: CrearMantenimientoDto) {
    return this.port.crear(dto);
  }
}
