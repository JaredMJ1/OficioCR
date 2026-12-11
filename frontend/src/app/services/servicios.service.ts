import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Servicio } from '../interfaces/servicio';
import { Categoria } from '../interfaces/Categoria';

@Injectable({
    providedIn: 'root'
})
export class ServiciosService {

    private apiUrl = 'http://localhost:8081/api/v1/servicios';

    constructor(private http: HttpClient) { }

    private obtenerHeaders(): HttpHeaders {
        const token = sessionStorage.getItem('access_token');

        return new HttpHeaders({
            Authorization: `Bearer ${token}`
        });
    }

    obtenerServicios(): Observable<Servicio[]> {
        return this.http.get<Servicio[]>(this.apiUrl, {
            headers: this.obtenerHeaders()
        });
    }

    obtenerServicio(id: number): Observable<Servicio> {
        return this.http.get<Servicio>(`${this.apiUrl}/${id}`, {
            headers: this.obtenerHeaders()
        });
    }

    crearServicio(servicio: Servicio): Observable<Servicio> {
        return this.http.post<Servicio>(this.apiUrl, servicio, {
            headers: this.obtenerHeaders()
        });
    }

    actualizarServicio(id: number, servicio: Servicio): Observable<Servicio> {
        return this.http.put<Servicio>(`${this.apiUrl}/${id}`, servicio, {
            headers: this.obtenerHeaders()
        });
    }
    obtenerCategorias(): Observable<Categoria[]> {
        return this.http.get<Categoria[]>('http://localhost:8081/api/v1/categorias', {
            headers: this.obtenerHeaders()
        });
    }

    eliminarServicio(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`, {
            headers: this.obtenerHeaders()
        });
    }
}
