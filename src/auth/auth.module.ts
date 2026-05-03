import { Module } from '@nestjs/common';
import { AUTH_PORT } from './domain/auth.port';
import { AuthRepository } from './infrastructure/auth.repository';
import { AuthService } from './application/auth.service';
import { AuthController } from './infrastructure/auth.controller';

@Module({
  controllers: [AuthController],
  providers: [
    AuthService,
    { provide: AUTH_PORT, useClass: AuthRepository },
  ],
  exports: [AuthService],
})
export class AuthModule {}
