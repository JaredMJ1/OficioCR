import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { switchMap, finalize } from 'rxjs';
import { SesionService } from '../services/sesion.service';


interface Trabajador {
  id: number;
  nombre: string;
}

interface Conversacion {
  id: number;
}

@Component({
  selector: 'app-buscar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h1>Trabajadores</h1>

    <div class="row" style="margin-bottom: 1rem">
      <input
        class="input grow"
        [(ngModel)]="busqueda"
        placeholder="Buscar trabajador..."
        aria-label="Buscar trabajador"
      >
    </div>

    @if (cargando()) {
      <p class="card muted">Cargando trabajadores...</p>
    } @else if (error()) {
      <p class="card muted">{{ error() }}</p>
    } @else {
      <div class="stack">
        @for (t of trabajadoresFiltrados(); track t.id) {
          <div class="card row">
            <span class="avatar">
              {{ t.nombre.charAt(0).toUpperCase() }}
            </span>

            <div class="grow">
              <strong>{{ t.nombre }}</strong>
              <div class="muted">Trabajador de OficioCR</div>
            </div>

            <button
              class="btn line"
              [disabled]="abriendo() === t.id"
              (click)="enviarMensaje(t)"
            >
              {{ abriendo() === t.id ? 'Enviando...' : 'Enviar mensaje' }}
            </button>
          </div>
        } @empty {
          <p class="card muted">
            No encontramos trabajadores.
          </p>
        }
      </div>
    }
  `
})
export class BuscarComponent implements OnInit {
  private http = inject(HttpClient);
  private router = inject(Router);
  private sesionService = inject(SesionService);

  trabajadores = signal<Trabajador[]>([]);
  cargando = signal(true);
  error = signal('');
  abriendo = signal<number | null>(null);

  busqueda = '';

  private readonly apiUrl = 'http://localhost:8081';

  ngOnInit(): void {
    this.http.get<Trabajador[]>(`${this.apiUrl}/api/v1/usuarios`)
      .subscribe({
        next: datos => {
          this.trabajadores.set(datos);
          this.cargando.set(false);
        },
        error: () => {
          this.error.set('No fue posible cargar los trabajadores.');
          this.cargando.set(false);
        }
      });
  }

  trabajadoresFiltrados(): Trabajador[] {
    const texto = this.busqueda.toLowerCase().trim();

    return this.trabajadores().filter(t =>
      t.nombre.toLowerCase().includes(texto)
    );
  }

  enviarMensaje(trabajador: Trabajador): void {
    const usuarioId = this.sesionService.obtenerUsuarioId();

    if (!usuarioId) {
      this.error.set('No se pudo identificar tu sesión.');
      return;
    }

    this.error.set('');
    this.abriendo.set(trabajador.id);

    this.http.post<Conversacion>(
      `${this.apiUrl}/api/conversaciones`,
      null,
      {
        params: {
          trabajadorId: trabajador.id.toString()
        }
      }
    ).pipe(
      switchMap(conversacion =>
        this.http.post(
          `${this.apiUrl}/api/mensajes`,
          {
            conversacionId: conversacion.id,
            remitenteId: usuarioId,
            contenido: 'Hola, estoy interesado en tus servicios. ¿Podrías brindarme más información?'
          }
        )
      ),
      finalize(() => this.abriendo.set(null))
    ).subscribe({
      next: () => {
        this.router.navigate(['/mensajes']);
      },
      error: () => {
        this.error.set('No fue posible iniciar la conversación. Inténtalo nuevamente.');
      }
    });
  }
}
