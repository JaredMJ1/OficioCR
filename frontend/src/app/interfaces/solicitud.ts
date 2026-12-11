export interface Solicitud {
  id?: number;
  clienteId: number;
  servicioId: number;
  estadoSolicitudId: number;
  descripcion: string;
  direccion: string;
  fechaSolicitada: string;
  activo?: boolean;
}

export interface ServicioResumen {
  id: number;
  trabajadorId: number;
  nombre: string;
  activo?: boolean;
}
