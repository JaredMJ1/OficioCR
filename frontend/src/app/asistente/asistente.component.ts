
import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';
import { SesionService } from '../services/sesion.service';

interface Recomendacion {
  id: number;
  usuarioId: number;
  consulta: string;
  respuesta: string;
  activo: boolean;
  creadoEn: string;
}

@Component({
  selector: 'app-asistente',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asistente.component.html',
  styleUrl: './asistente.component.css'
})
export class AsistenteComponent implements OnInit, AfterViewChecked {

  private http = inject(HttpClient);
  private sesion = inject(SesionService);

  @ViewChild('chatMessages') chatMessages!: ElementRef<HTMLDivElement>;

  private desplazamientoPendiente = false;

  private readonly url = 'http://localhost:8081/api/recomendaciones';

  consulta = '';
  recomendaciones: Recomendacion[] = [];
  cargando = false;
  error = '';

  ngOnInit(): void {
    this.cargarHistorial();
  }

  ngAfterViewChecked(): void {
    if (this.desplazamientoPendiente && this.chatMessages) {
      const elemento = this.chatMessages.nativeElement;
      elemento.scrollTop = elemento.scrollHeight;
      this.desplazamientoPendiente = false;
    }
  }

  cargarHistorial(): void {
    const usuarioId = this.sesion.obtenerUsuarioId();

    if (usuarioId === null) {
      this.error = 'No se pudo identificar al usuario. Inicia sesión nuevamente.';
      return;
    }

    this.http.get<Recomendacion[]>(
      `${this.url}/usuario/${usuarioId}`
    ).subscribe({
      next: (datos) => {
        this.recomendaciones = datos.sort(
          (a, b) =>
            new Date(a.creadoEn).getTime() -
            new Date(b.creadoEn).getTime()
        );

        this.desplazamientoPendiente = true;
      },
      error: (err) => {
        console.error('Error al cargar el historial:', err);
        this.error = 'No se pudo cargar el historial de consultas.';
      }
    });
  }

  recomendar(): void {
    const texto = this.consulta.trim();
    const usuarioId = this.sesion.obtenerUsuarioId();

    if (!texto || this.cargando) {
      return;
    }

    if (usuarioId === null) {
      this.error = 'No se pudo identificar al usuario. Inicia sesión nuevamente.';
      return;
    }

    this.error = '';
    this.cargando = true;

    this.http.post<Recomendacion>(this.url, {
      usuarioId: usuarioId,
      consulta: texto
    }).pipe(
      finalize(() => {
        this.cargando = false;
        this.desplazamientoPendiente = true;
      })
    ).subscribe({
      next: (respuesta) => {
        this.recomendaciones = [
          ...this.recomendaciones,
          respuesta
        ];

        this.consulta = '';
        this.desplazamientoPendiente = true;
      },
      error: (err) => {
        console.error('Error al consultar la IA:', err);
        this.error = 'No se pudo obtener una recomendación. Comprueba que el backend y Ollama estén funcionando.';
      }
    });
  }
}
