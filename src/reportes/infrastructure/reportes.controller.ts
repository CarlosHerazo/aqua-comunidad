import { Body, Controller, Get, NotFoundException, Param, Patch, Post } from '@nestjs/common';
import { ReportesService } from '../application/reportes.service';
import type { ActualizarReporteDto, CrearReporteDto } from '../domain/reporte.entity';

@Controller('reportes')
export class ReportesController {
  constructor(private readonly reportesService: ReportesService) {}

  @Get()
  getAll() {
    return this.reportesService.getAll();
  }

  @Get(':id')
  getPorId(@Param('id') id: string) {
    const r = this.reportesService.getPorId(Number(id));
    if (!r) throw new NotFoundException('Reporte no encontrado');
    return r;
  }

  @Post()
  crear(@Body() dto: CrearReporteDto) {
    return this.reportesService.crear(dto);
  }

  @Patch(':id')
  actualizar(@Param('id') id: string, @Body() dto: ActualizarReporteDto) {
    const r = this.reportesService.actualizar(Number(id), dto);
    if (!r) throw new NotFoundException('Reporte no encontrado');
    return r;
  }
}
