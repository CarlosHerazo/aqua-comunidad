import { Controller, Get, Param, Patch } from '@nestjs/common';
import { NotificacionesService } from '../application/notificaciones.service';

@Controller('notificaciones')
export class NotificacionesController {
  constructor(private readonly service: NotificacionesService) {}

  @Get()
  getTodas() {
    return this.service.getTodas();
  }

  @Patch(':id/leer')
  marcarLeida(@Param('id') id: string) {
    return this.service.marcarLeida(Number(id));
  }

  @Patch('leer-todas/accion')
  marcarTodasLeidas() {
    return this.service.marcarTodasLeidas();
  }
}
