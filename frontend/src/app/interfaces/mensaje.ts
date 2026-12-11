export interface Mensaje {
  id?: number;
  conversacionId: number;
  remitenteId: number;
  contenido: string;
  activo?: boolean;
  enviadoEn?: string;
}
