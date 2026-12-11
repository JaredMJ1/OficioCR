export interface Notificacion {
  id: number;
  usuarioId: number;
  mensajeId: number | null;
  tipo: string;
  contenido: string;
  leida: boolean;
  activo: boolean;
  creadoEn: string;
}