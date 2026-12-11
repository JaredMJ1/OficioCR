import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';

import {
  SolicitudApiService,
  SolicitudApi
} from '../services/solicitud-api.service';

import { SesionService } from '../services/sesion.service';

@Component({
  selector: 'app-solicitud',
  standalone: true,
  imports: [RouterLink, DatePipe],
  template: `
    <h1>Mis solicitudes</h1>

    @if (cargando) {
      <div class="card muted">
        Cargando tus solicitudes...
      </div>
    } @else if (error) {
      <div class="card">
        <p>{{ error }}</p>
        <button class="btn" (click)="cargarSolicitudes()">
          Reintentar
        </button>
      </div>
    } @else if (solicitudes.length > 0) {

      @for (s of solicitudes; track s.id) {
        <div class="card stack">
          <div class="row">
            <div class="grow">
              <h2>Solicitud #{{ s.id }}</h2>
              <div class="muted">
                Servicio ID: {{ s.servicioId }}
              </div>
            </div>

            <span class="badge">
              Estado ID: {{ s.estadoSolicitudId }}
            </span>
          </div>

          <p>{{ s.descripcion }}</p>

          <div>
            <strong>Dirección:</strong> {{ s.direccion }}
          </div>

          <div>
            <strong>Fecha solicitada:</strong>
            {{ s.fechaSolicitada | date:'dd/MM/yyyy' }}
          </div>

          <div class="muted">
            Registrada:
            {{ s.creadoEn | date:'dd/MM/yyyy HH:mm' }}
          </div>

          <div class="row">
            <a class="btn line" routerLink="/mensajes">
              Mensajes
            </a>
          </div>
        </div>
      }

    } @else {
      <p class="card muted">
        Aún no tienes solicitudes.
        <a routerLink="/buscar">Busca un profesional</a>
        para crear una.
      </p>
    }
  `
})
export class SolicitudComponent implements OnInit {

  private readonly solicitudApi = inject(SolicitudApiService);
  private readonly sesion = inject(SesionService);

  solicitudes: SolicitudApi[] = [];
  cargando = true;
  error = '';

  ngOnInit(): void {
    this.cargarSolicitudes();
  }

  cargarSolicitudes(): void {
    const clienteId = Number(this.sesion.obtenerUsuarioId());

    if (!Number.isFinite(clienteId) || clienteId <= 0) {
      this.error = 'No se pudo identificar al usuario. Inicia sesión nuevamente.';
      this.cargando = false;
      return;
    }

    this.cargando = true;
    this.error = '';

    this.solicitudApi.obtenerPorCliente(clienteId).subscribe({
      next: (respuesta: SolicitudApi[]) => {
        this.solicitudes = respuesta;
        this.cargando = false;
      },
      error: (err: unknown) => {
        console.error('Error al cargar solicitudes:', err);
        this.error = 'No fue posible cargar tus solicitudes.';
        this.cargando = false;
      }
    });
  }
}

