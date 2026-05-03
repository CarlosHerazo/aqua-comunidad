import { Inject, Injectable } from '@nestjs/common';
import { ALERTAS_PORT, type IAlertasPort } from '../domain/alertas.port';

@Injectable()
export class AlertasService {
  constructor(
    @Inject(ALERTAS_PORT) private readonly alertasPort: IAlertasPort,
  ) {}

  getAll() {
    return this.alertasPort.obtenerTodas();
  }
}
