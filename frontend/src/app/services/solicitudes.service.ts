
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServicioResumen, Solicitud } from '../interfaces/solicitud';

@Injectable({
  providedIn: 'root'
})
export class SolicitudesService {

  private apiUrl = 'http://localhost:8081/api/v1';

  constructor(private http: HttpClient) {}

  private obtenerHeaders(): HttpHeaders {
    const token = sessionStorage.getItem('access_token');

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  obtenerSolicitudes(): Observable<Solicitud[]> {
    return this.http.get<Solicitud[]>(
      `${this.apiUrl}/solicitudes`,
      { headers: this.obtenerHeaders() }
    );
  }

  obtenerSolicitud(id: number): Observable<Solicitud> {
    return this.http.get<Solicitud>(
      `${this.apiUrl}/solicitudes/${id}`,
      { headers: this.obtenerHeaders() }
    );
  }

  crearSolicitud(solicitud: Solicitud): Observable<Solicitud> {
    return this.http.post<Solicitud>(
      `${this.apiUrl}/solicitudes`,
      solicitud,
      { headers: this.obtenerHeaders() }
    );
  }

  actualizarSolicitud(id: number, solicitud: Solicitud): Observable<Solicitud> {
    return this.http.put<Solicitud>(
      `${this.apiUrl}/solicitudes/${id}`,
      solicitud,
      { headers: this.obtenerHeaders() }
    );
  }

  obtenerServicios(): Observable<ServicioResumen[]> {
    return this.http.get<ServicioResumen[]>(
      `${this.apiUrl}/servicios`,
      { headers: this.obtenerHeaders() }
    );
  }
}
