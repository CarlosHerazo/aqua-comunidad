import { Injectable } from '@nestjs/common';
import type { IAlertasPort } from '../domain/alertas.port';
import type { Alerta } from '../domain/alerta.entity';
import { SensoresService } from '../../sensores/application/sensores.service';

@Injectable()
export class AlertasRepository implements IAlertasPort {
  constructor(private readonly sensoresService: SensoresService) {}

  private readonly alertasSeed: Alerta[] = [
    {
      id: 1,
      tipo: 'ADVERTENCIA',
      mensaje: 'Turbidez elevada en sector norte',
      nivel: 'MEDIA',
      sector: 'Norte',
      fechaHora: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      lat: 8.892,
      lon: -75.622,
      tanqueId: 'TANQ-001',
    },
    {
      id: 2,
      tipo: 'OK',
      mensaje: 'Filtro UV funcionando correctamente',
      nivel: 'INFO',
      sector: 'General',
      fechaHora: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      lat: 8.876,
      lon: -75.618,
      tanqueId: 'TANQ-002',
    },
    {
      id: 3,
      tipo: 'ADVERTENCIA',
      mensaje: 'Presión baja en red sur — revisar bomba',
      nivel: 'MEDIA',
      sector: 'Sur',
      fechaHora: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      lat: 8.860,
      lon: -75.616,
      tanqueId: 'TANQ-003',
    },
    {
      id: 4,
      tipo: 'OK',
      mensaje: 'Nivel óptimo en Barrio La Fe',
      nivel: 'INFO',
      sector: 'La Fe',
      fechaHora: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      lat: 8.879,
      lon: -75.605,
      tanqueId: 'TANQ-004',
    },
    {
      id: 5,
      tipo: 'CRITICO',
      mensaje: 'Nivel crítico bajo en Zona Industrial',
      nivel: 'ALTA',
      sector: 'Industrial',
      fechaHora: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      lat: 8.896,
      lon: -75.632,
      tanqueId: 'TANQ-005',
    },
  ];

  obtenerTodas(): Alerta[] {
    const alertas = [...this.alertasSeed];
    const estado = this.sensoresService.getEstado();
    const { ph, turbidez } = estado.calidad;

    if (estado.calidad.estado === 'CRITICO') {
      alertas.unshift({
        id: Date.now(),
        tipo: 'CRITICO',
        mensaje: `Calidad crítica: pH ${ph}, turbidez ${turbidez} NTU`,
        nivel: 'ALTA',
        sector: 'General',
        fechaHora: new Date().toISOString(),
        lat: 8.876,
        lon: -75.618,
        tanqueId: 'TANQ-002',
      });
    } else if (estado.calidad.estado === 'ADVERTENCIA') {
      alertas.unshift({
        id: Date.now(),
        tipo: 'ADVERTENCIA',
        mensaje: `Parámetros en advertencia: pH ${ph}, turbidez ${turbidez} NTU`,
        nivel: 'MEDIA',
        sector: 'General',
        fechaHora: new Date().toISOString(),
        lat: 8.876,
        lon: -75.618,
        tanqueId: 'TANQ-002',
      });
    }

    return alertas;
  }
}
