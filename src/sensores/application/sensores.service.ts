import { Inject, Injectable } from '@nestjs/common';
import { SENSORES_PORT, type ISensoresPort } from '../domain/sensores.port';

@Injectable()
export class SensoresService {
  constructor(
    @Inject(SENSORES_PORT) private readonly sensoresPort: ISensoresPort,
  ) {}

  getTanques() {
    return this.sensoresPort.obtenerTanques();
  }

  getEstado(tanqueId?: string) {
    return this.sensoresPort.obtenerEstado(tanqueId);
  }

  getHistorial(tanqueId?: string) {
    return this.sensoresPort.obtenerHistorial(tanqueId);
  }

  getComparativa() {
    return this.sensoresPort.obtenerComparativa();
  }
}
