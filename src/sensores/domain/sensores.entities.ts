export type EstadoCalidad = 'NORMAL' | 'ADVERTENCIA' | 'CRITICO';
export type Tendencia = 'SUBIENDO' | 'ESTABLE' | 'BAJANDO';

export interface Bomba {
  id: number;
  nombre: string;
  activa: boolean;
  eficiencia: number;
}

export interface InfoTanque {
  id: string;
  serial: string;
  nombre: string;
  sector: string;
  capacidadTotal: number;
  lat: number;
  lon: number;
}

export interface EstadoSensores {
  tanqueInfo: InfoTanque;
  tanque: {
    nivelPorcentaje: number;
    litrosDisponibles: number;
    capacidadTotal: number;
    tendencia: Tendencia;
  };
  calidad: {
    ph: number;
    turbidez: number;
    temperatura: number;
    cloro: number;
    conductividad: number;
    oxigenoDisuelto: number;
    indiceCalidad: number;
    etiquetaCalidad: string;
    estado: EstadoCalidad;
  };
  flujo: {
    caudal: number;
    presion: number;
    consumoHoy: number;
    consumoSemana: number;
  };
  infraestructura: {
    sensoresActivos: number;
    sensoresTotal: number;
    bombas: Bomba[];
    ultimoMantenimiento: string;
  };
  ultimaActualizacion: string;
}

export interface LecturaHistorial {
  hora: string;
  ph: number;
  turbidez: number;
  nivelTanque: number;
  caudal: number;
  cloro: number;
}

export interface ComparativaTanque {
  tanque: InfoTanque;
  nivelPorcentaje: number;
  litrosDisponibles: number;
  ph: number;
  turbidez: number;
  indiceCalidad: number;
  etiquetaCalidad: string;
  estadoCalidad: EstadoCalidad;
  caudal: number;
  tendencia: Tendencia;
  ultimaActualizacion: string;
}
