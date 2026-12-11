import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Mensaje {
  id?: number;
  conversacionId: number;
  remitenteId: number;
  contenido: string;
  activo?: boolean;
  enviadoEn?: string;
}

@Injectable({
  providedIn: 'root'
})
export class MensajeService {

  private readonly url = 'http://localhost:8081/api/mensajes';

  constructor(private http: HttpClient) {}

  obtenerPorConversacion(conversacionId: number): Observable<Mensaje[]> {
    return this.http.get<Mensaje[]>(
      `${this.url}/conversacion/${conversacionId}`
    );
  }

  enviar(mensaje: {
    conversacionId: number;
    remitenteId: number;
    contenido: string;
  }): Observable<Mensaje> {
    return this.http.post<Mensaje>(this.url, mensaje);
  }
}
