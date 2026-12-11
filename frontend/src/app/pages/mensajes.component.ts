import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  Conversacion,
  ConversacionService
} from '../services/conversacion.service';

import {
  Mensaje,
  MensajeService
} from '../services/mensaje.service';

import { SesionService } from '../services/sesion.service';

@Component({
  selector: 'app-mensajes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <main class="mensajes-container">

      <h1>Mis mensajes</h1>
      <p class="descripcion">
        Consulta tus conversaciones en OficioCR.
      </p>

      <div *ngIf="cargandoConversaciones" class="estado">
        Cargando conversaciones...
      </div>

      <div *ngIf="error" class="error">
        {{ error }}
      </div>

      <div
        class="chat-layout"
        *ngIf="!cargandoConversaciones && !error"
      >

        <aside class="lista-conversaciones">
          <h2>Conversaciones</h2>

          <div
            *ngIf="conversaciones.length === 0"
            class="vacio"
          >
            No tienes conversaciones todavía.
          </div>

          <button
            type="button"
            *ngFor="let conversacion of conversaciones"
            class="conversacion"
            [class.seleccionada]="conversacionSeleccionada?.id === conversacion.id"
            (click)="seleccionarConversacion(conversacion)"
          >
            <strong>
              Conversación #{{ conversacion.id }}
            </strong>

            <small>
              Estado: {{ conversacion.activo ? 'Activa' : 'Inactiva' }}
            </small>
          </button>
        </aside>

        <section class="chat">

          <ng-container *ngIf="conversacionSeleccionada; else sinSeleccion">

            <header class="chat-header">
              <div>
                <h2>
                  Conversación #{{ conversacionSeleccionada.id }}
                </h2>
                <span>Mensajería OficioCR</span>
              </div>

              <span class="estado-chat">
                {{ conversacionSeleccionada.activo ? 'Activa' : 'Inactiva' }}
              </span>
            </header>

            <div class="mensajes-lista">

              <div *ngIf="cargandoMensajes" class="vacio">
                Cargando mensajes...
              </div>

              <div
                *ngIf="!cargandoMensajes && mensajes.length === 0"
                class="vacio"
              >
                Todavía no hay mensajes. ¡Envía el primero!
              </div>

              <div
                *ngFor="let mensaje of mensajes"
                class="mensaje"
                [class.mio]="mensaje.remitenteId === usuarioId"
              >
                <div class="burbuja">
                  {{ mensaje.contenido }}

                  <small *ngIf="mensaje.enviadoEn">
                    {{ mensaje.enviadoEn | date:'shortTime' }}
                  </small>
                </div>
              </div>

            </div>

            <form
              class="formulario-mensaje"
              (ngSubmit)="enviarMensaje()"
            >
              <input
                type="text"
                name="contenido"
                [(ngModel)]="nuevoMensaje"
                placeholder="Escribe un mensaje..."
                autocomplete="off"
                [disabled]="enviando || !conversacionSeleccionada.activo"
              />

              <button
                type="submit"
                [disabled]="!nuevoMensaje.trim() || enviando || !conversacionSeleccionada.activo"
              >
                {{ enviando ? 'Enviando...' : 'Enviar' }}
              </button>
            </form>

            <p *ngIf="errorMensaje" class="error error-mensaje">
              {{ errorMensaje }}
            </p>

          </ng-container>

          <ng-template #sinSeleccion>
            <div class="sin-seleccion">
              <div class="icono-chat">💬</div>
              <h2>Selecciona una conversación</h2>
              <p>Elige una conversación para comenzar a chatear.</p>
            </div>
          </ng-template>

        </section>
      </div>
    </main>
  `,

  styles: [`

    /* CONTENEDOR GENERAL */

    .mensajes-container {
      max-width: 1200px;
      margin: 35px auto;
      padding: 20px;
      color: var(--text);
    }

    .mensajes-container h1 {
      font-size: 30px;
      margin-bottom: 12px;
      color: var(--text);
    }

    .descripcion {
      margin-bottom: 25px;
      color: var(--muted);
    }

    /* ESTRUCTURA DEL CHAT */

    .chat-layout {
      display: grid;
      grid-template-columns: 300px 1fr;
      gap: 20px;
      min-height: 520px;
    }

    .lista-conversaciones,
    .chat {
      background: var(--card);
      color: var(--text);
      border: 1px solid var(--line);
      border-radius: 12px;
      overflow: hidden;
    }

    /* LISTA DE CONVERSACIONES */

    .lista-conversaciones {
      padding: 18px;
    }

    .lista-conversaciones h2 {
      font-size: 20px;
      margin: 0 0 15px;
      color: var(--text);
    }

    .conversacion {
      display: flex;
      flex-direction: column;
      gap: 8px;
      width: 100%;
      padding: 15px;
      margin-top: 10px;
      border: 1px solid var(--line);
      border-radius: 9px;
      background: var(--card);
      color: var(--text);
      text-align: left;
      cursor: pointer;
      transition: .2s;
    }

    .conversacion:hover {
      border-color: var(--primary);
    }

    .conversacion.seleccionada {
      background: var(--surface);
      border-color: var(--primary);
    }

    .conversacion small {
      color: var(--muted);
    }

    /* PANEL DEL CHAT */

    .chat {
      display: flex;
      flex-direction: column;
      min-height: 520px;
    }

    .chat-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 18px 22px;
      border-bottom: 1px solid var(--line);
    }

    .chat-header h2 {
      margin: 0 0 5px;
      font-size: 20px;
      color: var(--text);
    }

    .chat-header span {
      color: var(--muted);
      font-size: 13px;
    }

    .estado-chat {
      padding: 6px 12px;
      border-radius: 20px;
      background: var(--surface);
      color: var(--ok) !important;
      font-weight: 600;
    }

    /* MENSAJES */

    .mensajes-lista {
      display: flex;
      flex-direction: column;
      gap: 12px;
      flex: 1;
      min-height: 300px;
      max-height: 420px;
      overflow-y: auto;
      padding: 20px;
      background: var(--bg);
    }

    .mensaje {
      display: flex;
      justify-content: flex-start;
    }

    .mensaje.mio {
      justify-content: flex-end;
    }

    .burbuja {
      max-width: 75%;
      padding: 12px 15px;
      border-radius: 14px;
      background: var(--surface);
      color: var(--text);
      overflow-wrap: anywhere;
    }

    .mensaje.mio .burbuja {
      background: var(--primary);
      color: #ffffff;
    }

    .burbuja small {
      display: block;
      margin-top: 6px;
      font-size: 10px;
      text-align: right;
      opacity: .75;
    }

    /* FORMULARIO */

    .formulario-mensaje {
      display: flex;
      gap: 10px;
      padding: 15px;
      border-top: 1px solid var(--line);
      background: var(--card);
    }

    .formulario-mensaje input {
      flex: 1;
      min-width: 0;
      padding: 12px;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: var(--card);
      color: var(--text);
      outline: none;
      font: inherit;
    }

    .formulario-mensaje input:focus {
      border-color: var(--info);
    }

    .formulario-mensaje input::placeholder {
      color: var(--muted);
    }

    .formulario-mensaje button {
      padding: 12px 22px;
      border: none;
      border-radius: 8px;
      background: var(--secondary);
      color: #1a1200;
      cursor: pointer;
      font-weight: 600;
      transition: .2s;
    }

    .formulario-mensaje button:hover:not(:disabled) {
      opacity: .85;
    }

    .formulario-mensaje button:disabled {
      opacity: .5;
      cursor: not-allowed;
    }

    /* ESTADOS */

    .sin-seleccion,
    .vacio,
    .estado {
      margin: auto;
      padding: 25px;
      text-align: center;
      color: var(--muted);
    }

    .sin-seleccion h2 {
      color: var(--text);
    }

    .icono-chat {
      font-size: 42px;
      margin-bottom: 10px;
    }

    .error {
      color: var(--bad);
      padding: 10px;
    }

    .error-mensaje {
      margin: 0;
    }

    /* RESPONSIVE */

    @media (max-width: 700px) {

      .mensajes-container {
        padding: 15px;
      }

      .chat-layout {
        grid-template-columns: 1fr;
      }

      .chat {
        min-height: 450px;
      }

      .mensajes-lista {
        min-height: 250px;
      }
    }

  `]
})
export class MensajesComponent implements OnInit {

  conversaciones: Conversacion[] = [];
  mensajes: Mensaje[] = [];

  conversacionSeleccionada: Conversacion | null = null;

  usuarioId: number | null = null;
  nuevoMensaje = '';

  cargandoConversaciones = true;
  cargandoMensajes = false;
  enviando = false;

  error = '';
  errorMensaje = '';

  constructor(
    private conversacionService: ConversacionService,
    private mensajeService: MensajeService,
    private sesionService: SesionService
  ) {}

  ngOnInit(): void {
    this.usuarioId = this.sesionService.obtenerUsuarioId();
    this.cargarConversaciones();
  }

  cargarConversaciones(): void {
    this.conversacionService.obtenerMisConversaciones().subscribe({
      next: (respuesta) => {
        this.conversaciones = respuesta;
        this.cargandoConversaciones = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'No fue posible cargar tus conversaciones.';
        this.cargandoConversaciones = false;
      }
    });
  }

  seleccionarConversacion(conversacion: Conversacion): void {
    this.conversacionSeleccionada = conversacion;
    this.mensajes = [];
    this.nuevoMensaje = '';
    this.cargarMensajes(conversacion.id);
  }

  cargarMensajes(conversacionId: number): void {
    this.cargandoMensajes = true;
    this.errorMensaje = '';

    this.mensajeService.obtenerPorConversacion(conversacionId).subscribe({
      next: (respuesta) => {
        this.mensajes = respuesta;
        this.cargandoMensajes = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMensaje = 'No fue posible cargar los mensajes.';
        this.cargandoMensajes = false;
      }
    });
  }

  enviarMensaje(): void {

    if (
      !this.nuevoMensaje.trim() ||
      !this.conversacionSeleccionada ||
      this.usuarioId === null
    ) {
      return;
    }

    const contenido = this.nuevoMensaje.trim();

    this.enviando = true;
    this.errorMensaje = '';

    this.mensajeService.enviar({
      conversacionId: this.conversacionSeleccionada.id,
      remitenteId: this.usuarioId,
      contenido
    }).subscribe({
      next: (mensaje) => {
        this.mensajes = [...this.mensajes, mensaje];
        this.nuevoMensaje = '';
        this.enviando = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMensaje = 'No se pudo enviar el mensaje.';
        this.enviando = false;
      }
    });
  }
}
