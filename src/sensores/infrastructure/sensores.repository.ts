import { Injectable } from '@nestjs/common';
import type { ISensoresPort } from '../domain/sensores.port';
import type {
  EstadoCalidad,
  EstadoSensores,
  InfoTanque,
  LecturaHistorial,
  Tendencia,
} from '../domain/sensores.entities';

// Tanques registrados en Ciénaga de Oro, Córdoba
const TANQUES: InfoTanque[] = [
  { id: 'TANQ-001', serial: 'TANQ-001', nombre: 'Tanque Principal Norte', sector: 'Norte',      capacidadTotal: 8000,  lat: 8.892, lon: -75.622 },
  { id: 'TANQ-002', serial: 'TANQ-002', nombre: 'Tanque Centro',          sector: 'Centro',     capacidadTotal: 5000,  lat: 8.876, lon: -75.618 },
  { id: 'TANQ-003', serial: 'TANQ-003', nombre: 'Tanque Sur',             sector: 'Sur',        capacidadTotal: 6000,  lat: 8.860, lon: -75.616 },
  { id: 'TANQ-004', serial: 'TANQ-004', nombre: 'Tanque Barrio La Fe',    sector: 'La Fe',      capacidadTotal: 4000,  lat: 8.879, lon: -75.605 },
  { id: 'TANQ-005', serial: 'TANQ-005', nombre: 'Tanque Industrial',      sector: 'Industrial', capacidadTotal: 10000, lat: 8.896, lon: -75.632 },
];

const DEFAULT_TANQUE_ID = 'TANQ-002';

@Injectable()
export class SensoresRepository implements ISensoresPort {

  private calcularEstado(ph: number, turbidez: number): EstadoCalidad {
    if (ph < 6.0 || ph > 8.5 || turbidez > 10) return 'CRITICO';
    if ((ph >= 6.0 && ph < 6.5) || (turbidez >= 5 && turbidez <= 10)) return 'ADVERTENCIA';
    return 'NORMAL';
  }

  private calcularIndice(ph: number, turbidez: number, cloro: number): number {
    let score = 100;
    if (ph < 6.0 || ph > 9.0) score -= 35;
    else if (ph < 6.5 || ph > 8.5) score -= 18;
    else if (ph < 7.0 || ph > 8.0) score -= 5;
    if (turbidez > 10) score -= 35;
    else if (turbidez > 5) score -= 20;
    else if (turbidez > 1) score -= 8;
    if (cloro < 0.1 || cloro > 2.0) score -= 20;
    else if (cloro < 0.2 || cloro > 1.5) score -= 10;
    return Math.max(0, Math.min(100, Math.round(score)));
  }

  private etiquetaCalidad(index: number): string {
    if (index >= 85) return 'Excelente';
    if (index >= 70) return 'Buena';
    if (index >= 50) return 'Regular';
    return 'Deficiente';
  }

  private tendenciaAleatoria(): Tendencia {
    const r = Math.random();
    if (r < 0.33) return 'SUBIENDO';
    if (r < 0.66) return 'ESTABLE';
    return 'BAJANDO';
  }

  // Cada tanque tiene un perfil ligeramente distinto para dar variedad
  private perfilTanque(tanqueId: string) {
    const perfiles: Record<string, { phOffset: number; turbOffset: number; nivelMin: number; caudal: number }> = {
      'TANQ-001': { phOffset: 0.1,  turbOffset: 0.5,  nivelMin: 65, caudal: 14 },
      'TANQ-002': { phOffset: 0,    turbOffset: 0,    nivelMin: 60, caudal: 12 },
      'TANQ-003': { phOffset: -0.1, turbOffset: 1.5,  nivelMin: 55, caudal: 10 },
      'TANQ-004': { phOffset: 0.05, turbOffset: 0.8,  nivelMin: 70, caudal: 8  },
      'TANQ-005': { phOffset: 0.2,  turbOffset: -0.5, nivelMin: 75, caudal: 18 },
    };
    return perfiles[tanqueId] ?? perfiles['TANQ-002'];
  }

  obtenerTanques(): InfoTanque[] {
    return TANQUES;
  }

  obtenerEstado(tanqueId: string = DEFAULT_TANQUE_ID): EstadoSensores {
    const info = TANQUES.find(t => t.id === tanqueId) ?? TANQUES[1];
    const perfil = this.perfilTanque(info.id);

    const ph = parseFloat((6.8 + perfil.phOffset + Math.random() * 1.0).toFixed(2));
    const turbidez = parseFloat((Math.max(0.5, 2.0 + perfil.turbOffset + Math.random() * 3.0)).toFixed(2));
    const cloro = parseFloat((0.3 + Math.random() * 0.6).toFixed(2));
    const nivelPorcentaje = parseFloat((perfil.nivelMin + Math.random() * 20).toFixed(1));
    const indiceCalidad = this.calcularIndice(ph, turbidez, cloro);

    return {
      tanqueInfo: info,
      tanque: {
        nivelPorcentaje,
        litrosDisponibles: Math.round((nivelPorcentaje / 100) * info.capacidadTotal),
        capacidadTotal: info.capacidadTotal,
        tendencia: this.tendenciaAleatoria(),
      },
      calidad: {
        ph,
        turbidez,
        temperatura: parseFloat((24 + Math.random() * 4).toFixed(1)),
        cloro,
        conductividad: parseFloat((280 + Math.random() * 120).toFixed(0)),
        oxigenoDisuelto: parseFloat((7.5 + Math.random() * 2.0).toFixed(1)),
        indiceCalidad,
        etiquetaCalidad: this.etiquetaCalidad(indiceCalidad),
        estado: this.calcularEstado(ph, turbidez),
      },
      flujo: {
        caudal: parseFloat((perfil.caudal + Math.random() * 4).toFixed(1)),
        presion: parseFloat((2.8 + Math.random() * 1.2).toFixed(1)),
        consumoHoy: Math.round(3500 + Math.random() * 1500),
        consumoSemana: Math.round(22000 + Math.random() * 8000),
      },
      infraestructura: {
        sensoresActivos: Math.random() > 0.15 ? 8 : 7,
        sensoresTotal: 8,
        bombas: [
          { id: 1, nombre: 'Bomba Principal', activa: Math.random() > 0.05, eficiencia: Math.round(88 + Math.random() * 10) },
          { id: 2, nombre: 'Bomba Secundaria', activa: Math.random() > 0.35, eficiencia: Math.round(72 + Math.random() * 22) },
        ],
        ultimoMantenimiento: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      },
      ultimaActualizacion: new Date().toISOString(),
    };
  }

  obtenerComparativa() {
    return TANQUES.map(t => {
      const estado = this.obtenerEstado(t.id);
      return {
        tanque: t,
        nivelPorcentaje: estado.tanque.nivelPorcentaje,
        litrosDisponibles: estado.tanque.litrosDisponibles,
        ph: estado.calidad.ph,
        turbidez: estado.calidad.turbidez,
        indiceCalidad: estado.calidad.indiceCalidad,
        etiquetaCalidad: estado.calidad.etiquetaCalidad,
        estadoCalidad: estado.calidad.estado,
        caudal: estado.flujo.caudal,
        tendencia: estado.tanque.tendencia,
        ultimaActualizacion: estado.ultimaActualizacion,
      };
    });
  }

  obtenerHistorial(tanqueId: string = DEFAULT_TANQUE_ID): LecturaHistorial[] {
    const perfil = this.perfilTanque(tanqueId);
    const ahora = new Date();
    return Array.from({ length: 24 }, (_, i) => {
      const hora = new Date(ahora.getTime() - (23 - i) * 60 * 60 * 1000);
      return {
        hora: hora.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }),
        ph: parseFloat((6.8 + perfil.phOffset + Math.random() * 1.0).toFixed(2)),
        turbidez: parseFloat((Math.max(0.5, 2.0 + perfil.turbOffset + Math.random() * 3.0)).toFixed(2)),
        nivelTanque: parseFloat((perfil.nivelMin + Math.random() * 20).toFixed(1)),
        caudal: parseFloat((perfil.caudal + Math.random() * 4).toFixed(1)),
        cloro: parseFloat((0.3 + Math.random() * 0.6).toFixed(2)),
      };
    });
  }
}
