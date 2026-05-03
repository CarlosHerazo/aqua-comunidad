import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { MantenimientoService } from '../application/mantenimiento.service';
import type { CrearMantenimientoDto } from '../domain/mantenimiento.entity';

@Controller('mantenimiento')
export class MantenimientoController {
  constructor(private readonly service: MantenimientoService) {}

  @Get()
  getTodos() {
    return this.service.getTodos();
  }

  @Get(':tanqueId')
  getPorTanque(@Param('tanqueId') tanqueId: string) {
    return this.service.getPorTanque(tanqueId);
  }

  @Post()
  crear(@Body() dto: CrearMantenimientoDto) {
    return this.service.crear(dto);
  }
}
