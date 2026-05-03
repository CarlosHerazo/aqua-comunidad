import { Module } from '@nestjs/common';
import { ReportesController } from './infrastructure/reportes.controller';
import { ReportesService } from './application/reportes.service';
import { ReportesRepository } from './infrastructure/reportes.repository';
import { REPORTES_PORT } from './domain/reportes.port';

@Module({
  controllers: [ReportesController],
  providers: [
    ReportesService,
    { provide: REPORTES_PORT, useClass: ReportesRepository },
  ],
})
export class ReportesModule {}
