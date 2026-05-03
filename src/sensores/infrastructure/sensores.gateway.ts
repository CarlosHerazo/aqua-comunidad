import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { SensoresService } from '../application/sensores.service';

@Injectable()
@WebSocketGateway({ cors: { origin: '*' }, namespace: '/ws' })
export class SensoresGateway implements OnGatewayConnection, OnGatewayDisconnect, OnModuleInit {
  @WebSocketServer() server: Server;

  constructor(private readonly sensoresService: SensoresService) {}

  onModuleInit() {
    // Emite estado de todos los tanques cada 10 segundos
    setInterval(() => {
      const comparativa = this.sensoresService.getComparativa();
      this.server.emit('sensores:update', comparativa);

      // Emite alerta si algún tanque está en estado crítico
      comparativa.forEach(t => {
        if (t.estadoCalidad === 'CRITICO') {
          this.server.emit('alerta:critica', {
            tanqueId: t.tanque.id,
            serial: t.tanque.serial,
            nombre: t.tanque.nombre,
            mensaje: `pH ${t.ph} / turbidez ${t.turbidez} NTU fuera de rango`,
            fechaHora: new Date().toISOString(),
          });
        }
        if (t.nivelPorcentaje < 20) {
          this.server.emit('alerta:nivel', {
            tanqueId: t.tanque.id,
            serial: t.tanque.serial,
            nombre: t.tanque.nombre,
            nivelPorcentaje: t.nivelPorcentaje,
            fechaHora: new Date().toISOString(),
          });
        }
      });
    }, 10000);
  }

  handleConnection(client: Socket) {
    // Envía estado actual al cliente que se conecta
    const comparativa = this.sensoresService.getComparativa();
    client.emit('sensores:update', comparativa);
  }

  handleDisconnect(_client: Socket) {}
}
