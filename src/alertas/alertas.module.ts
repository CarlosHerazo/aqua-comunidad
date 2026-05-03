import { Module } from '@nestjs/common';
import { AlertasController } from './infrastructure/alertas.controller';
import { AlertasService } from './application/alertas.service';
import { AlertasRepository } from './infrastructure/alertas.repository';
import { ALERTAS_PORT } from './domain/alertas.port';
import { SensoresModule } from '../sensores/sensores.module';

@Module({
  imports: [SensoresModule],
  controllers: [AlertasController],
  providers: [
    AlertasService,
    { provide: ALERTAS_PORT, useClass: AlertasRepository },
  ],
})
export class AlertasModule {}
