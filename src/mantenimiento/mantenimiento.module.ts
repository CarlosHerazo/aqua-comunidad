import { Module } from '@nestjs/common';
import { MANTENIMIENTO_PORT } from './domain/mantenimiento.port';
import { MantenimientoRepository } from './infrastructure/mantenimiento.repository';
import { MantenimientoService } from './application/mantenimiento.service';
import { MantenimientoController } from './infrastructure/mantenimiento.controller';

@Module({
  controllers: [MantenimientoController],
  providers: [
    MantenimientoService,
    { provide: MANTENIMIENTO_PORT, useClass: MantenimientoRepository },
  ],
  exports: [MantenimientoService],
})
export class MantenimientoModule {}
