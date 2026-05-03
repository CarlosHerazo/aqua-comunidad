import { Controller, Get, Query } from '@nestjs/common';
import { SensoresService } from '../application/sensores.service';

@Controller('sensores')
export class SensoresController {
  constructor(private readonly sensoresService: SensoresService) {}

  @Get('tanques')
  getTanques() {
    return this.sensoresService.getTanques();
  }

  @Get('estado')
  getEstado(@Query('tanqueId') tanqueId?: string) {
    return this.sensoresService.getEstado(tanqueId);
  }

  @Get('historial')
  getHistorial(@Query('tanqueId') tanqueId?: string) {
    return this.sensoresService.getHistorial(tanqueId);
  }

  @Get('comparativa')
  getComparativa() {
    return this.sensoresService.getComparativa();
  }
}
