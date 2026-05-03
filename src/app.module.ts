import { Module } from '@nestjs/common';
import { SensoresModule } from './sensores/sensores.module';
import { ReportesModule } from './reportes/reportes.module';
import { AlertasModule } from './alertas/alertas.module';
import { AuthModule } from './auth/auth.module';
import { MantenimientoModule } from './mantenimiento/mantenimiento.module';
import { NotificacionesModule } from './notificaciones/notificaciones.module';

@Module({
  imports: [
    SensoresModule,
    ReportesModule,
    AlertasModule,
    AuthModule,
    MantenimientoModule,
    NotificacionesModule,
  ],
})
export class AppModule {}
