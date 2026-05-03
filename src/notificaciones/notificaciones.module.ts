import { Module } from '@nestjs/common';
import { NOTIFICACIONES_PORT } from './domain/notificaciones.port';
import { NotificacionesRepository } from './infrastructure/notificaciones.repository';
import { NotificacionesService } from './application/notificaciones.service';
import { NotificacionesController } from './infrastructure/notificaciones.controller';

@Module({
  controllers: [NotificacionesController],
  providers: [
    NotificacionesService,
    { provide: NOTIFICACIONES_PORT, useClass: NotificacionesRepository },
  ],
  exports: [NotificacionesService],
})
export class NotificacionesModule {}
