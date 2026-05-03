import { Module } from '@nestjs/common';
import { SensoresController } from './infrastructure/sensores.controller';
import { SensoresService } from './application/sensores.service';
import { SensoresRepository } from './infrastructure/sensores.repository';
import { SensoresGateway } from './infrastructure/sensores.gateway';
import { SENSORES_PORT } from './domain/sensores.port';

@Module({
  controllers: [SensoresController],
  providers: [
    SensoresService,
    SensoresGateway,
    { provide: SENSORES_PORT, useClass: SensoresRepository },
  ],
  exports: [SensoresService],
})
export class SensoresModule {}
