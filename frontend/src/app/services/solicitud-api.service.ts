import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SolicitudApi {
  id: number;
  clienteId: number;
  servicioId: number;
  estadoSolicitudId: number;
  descripcion: string;
  direccion: string;
  fechaSolicitada: string;
  activo: boolean;
  creadoEn: string;
  actualizadoEn: string;
}

export interface CrearSolicitud {
  clienteId: number;
  servicioId: number;
  estadoSolicitudId: number;
  descripcion: string;
  direccion: string;
  fechaSolicitada: string;
}

@Injectable({
  providedIn: 'root'
})
export class SolicitudApiService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:8081/api/solicitudes';

  obtenerPorCliente(clienteId: number): Observable<SolicitudApi[]> {
    return this.http.get<SolicitudApi[]>(
      `${this.apiUrl}/cliente/${clienteId}`
    );
  }

  obtenerTodas(): Observable<SolicitudApi[]> {
    return this.http.get<SolicitudApi[]>(this.apiUrl);
  }

  registrar(solicitud: CrearSolicitud): Observable<SolicitudApi> {
    return this.http.post<SolicitudApi>(this.apiUrl, solicitud);
  }
}
