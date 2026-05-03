import { Controller, Get } from '@nestjs/common';
import { AlertasService } from '../application/alertas.service';

@Controller('alertas')
export class AlertasController {
  constructor(private readonly alertasService: AlertasService) {}

  @Get()
  getAll() {
    return this.alertasService.getAll();
  }
}
