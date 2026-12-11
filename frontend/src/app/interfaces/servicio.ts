export interface Servicio {
  id?: number;
  trabajadorId: number;
  categoriaId: number;
  nombre: string;
  descripcion: string;
  precio: number;
  zona: string;
  activo?: boolean;
}
