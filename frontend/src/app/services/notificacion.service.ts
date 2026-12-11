import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Notificacion } from '../interfaces/notificacion';

@Injectable({
  providedIn: 'root'
})
export class NotificacionService {

  private readonly url = 'http://localhost:8081/api/notificaciones';

  constructor(private http: HttpClient) {}

  obtenerPorUsuario(usuarioId: number): Observable<Notificacion[]> {
    return this.http.get<Notificacion[]>(
      `${this.url}/usuario/${usuarioId}`
    );
  }

  obtenerNoLeidas(usuarioId: number): Observable<Notificacion[]> {
    return this.http.get<Notificacion[]>(
      `${this.url}/usuario/${usuarioId}/no-leidas`
    );
  }

  marcarComoLeida(id: number): Observable<Notificacion> {
    return this.http.patch<Notificacion>(
      `${this.url}/${id}/leer`,
      {}
    );
  }
}