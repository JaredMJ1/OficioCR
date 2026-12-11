
import { Component, inject, signal, OnInit } from '@angular/core';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter, forkJoin } from 'rxjs';
import { SesionService } from './services/sesion.service';
import { NotificacionService } from './services/notificacion.service';
import { Notificacion } from './interfaces/notificacion';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  template: `
    @if (mostrarNavbar()) {
      <header class="top">

        <a
          [routerLink]="obtenerRutaDashboard()"
          class="logo"
          aria-label="OficioCR, inicio">
          Oficio<span>CR</span>
        </a>

        <nav aria-label="Principal">
          @for (l of links; track l.ruta) {
            <a
              [routerLink]="l.texto === 'Inicio' ? obtenerRutaDashboard() : l.ruta"
              routerLinkActive="on"
              [routerLinkActiveOptions]="{ exact: l.texto === 'Inicio' }">
              {{ l.texto }}
            </a>
          }
        </nav>

        <div class="header-actions">

          <div class="notification-container">

            <button
              type="button"
              class="icon notification-btn"
              (click)="alternarNotificaciones()"
              aria-label="Notificaciones">

              🔔

              @if (cantidadNoLeidas() > 0) {
                <span class="notification-count">
                  {{ cantidadNoLeidas() > 99 ? '99+' : cantidadNoLeidas() }}
                </span>
              }
            </button>

            @if (mostrarNotificaciones()) {
              <div class="notification-panel">

                <div class="notification-heading">
                  <strong>Notificaciones</strong>

                  @if (cantidadNoLeidas() > 0) {
                    <button
                      type="button"
                      class="mark-all"
                      (click)="marcarTodasComoLeidas()">
                      Marcar todas como leídas
                    </button>
                  }
                </div>

                @if (cargando()) {
                  <p class="empty">Cargando notificaciones...</p>
                } @else if (notificaciones().length === 0) {
                  <p class="empty">No tienes notificaciones.</p>
                } @else {
                  <div class="notification-list">

                    @for (n of notificaciones(); track n.id) {
                      <button
                        type="button"
                        class="notification-item"
                        [class.unread]="!n.leida"
                        (click)="marcarComoLeida(n)">

                        <strong>{{ n.tipo }}</strong>
                        <span>{{ n.contenido }}</span>

                        <small>
                          {{ n.creadoEn | date:'dd/MM/yyyy HH:mm' }}
                        </small>

                        <small>
                          {{ n.leida ? 'Leída' : 'Sin leer · Pulsa para marcar como leída' }}
                        </small>

                      </button>
                    }

                  </div>
                }

              </div>
            }

          </div>

          <button
            type="button"
            class="icon theme-btn"
            (click)="alternar()"
            [attr.aria-label]="oscuro() ? 'Usar modo claro' : 'Usar modo oscuro'">

            {{ oscuro() ? '☀' : '☾' }}

          </button>

        </div>

      </header>
    }

    <main>
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      padding: 16px 5%;
      background: var(--card);
      border-bottom: 1px solid var(--line);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .logo {
      font-size: 24px;
      font-weight: 700;
      color: var(--primary);
      text-decoration: none;
      white-space: nowrap;
    }

    .logo span {
      color: var(--secondary);
    }

    nav {
      display: flex;
      align-items: center;
      gap: 12px;
      flex: 1;
      justify-content: center;
    }

    nav a {
      color: var(--muted);
      text-decoration: none;
      font-weight: 500;
      white-space: nowrap;
      padding: 8px 12px;
      border-radius: 9px;
      transition: background 0.2s, color 0.2s;
    }

    nav a:hover {
      color: var(--primary);
      background: var(--surface);
    }

    nav a.on {
      color: var(--primary);
      background: var(--surface);
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .icon {
      width: 40px;
      height: 40px;
      border: 1px solid var(--line);
      border-radius: 50%;
      background: transparent;
      color: var(--text);
      font-size: 20px;
      cursor: pointer;
      display: grid;
      place-items: center;
      transition: background 0.2s;
    }

    .icon:hover {
      background: var(--surface);
    }

    .notification-container {
      position: relative;
    }

    .notification-btn {
      position: relative;
    }

    .notification-count {
      position: absolute;
      top: -6px;
      right: -6px;
      min-width: 19px;
      height: 19px;
      padding: 0 5px;
      border-radius: 20px;
      background: var(--bad);
      color: white;
      font-size: 11px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .notification-panel {
      position: absolute;
      top: 50px;
      right: 0;
      width: 340px;
      max-width: calc(100vw - 30px);
      max-height: 420px;
      overflow-y: auto;
      background: var(--card);
      color: var(--text);
      border: 1px solid var(--line);
      border-radius: 12px;
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.18);
      z-index: 200;
    }

    .notification-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 14px;
      border-bottom: 1px solid var(--line);
    }

    .mark-all {
      border: none;
      background: none;
      color: var(--link);
      cursor: pointer;
      font-size: 11px;
    }

    .mark-all:hover {
      text-decoration: underline;
    }

    .empty {
      padding: 22px 15px;
      text-align: center;
      color: var(--muted);
    }

    .notification-list {
      display: flex;
      flex-direction: column;
    }

    .notification-item {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 13px 15px;
      text-align: left;
      border: none;
      border-bottom: 1px solid var(--line);
      background: var(--card);
      color: var(--text);
      cursor: pointer;
      width: 100%;
    }

    .notification-item:hover,
    .notification-item.unread {
      background: var(--surface);
    }

    .notification-item.unread {
      border-left: 3px solid var(--info);
    }

    .notification-item small {
      color: var(--muted);
      font-size: 11px;
    }

    @media (max-width: 700px) {
      .top {
        flex-wrap: wrap;
      }

      nav {
        order: 3;
        width: 100%;
        justify-content: flex-start;
        overflow-x: auto;
      }
    }
  `]
})
export class AppComponent implements OnInit {

  private sesion = inject(SesionService);
  private notificacionService = inject(NotificacionService);

  mostrarNavbar = signal(true);
  mostrarNotificaciones = signal(false);

  notificaciones = signal<Notificacion[]>([]);
  cantidadNoLeidas = signal(0);
  cargando = signal(false);

  links = [
    { ruta: '/', texto: 'Inicio' },
    { ruta: '/buscar', texto: 'Buscar' },
    { ruta: '/mensajes', texto: 'Mensajes' },
    { ruta: '/pagos', texto: 'Pagos' },
    { ruta: '/asistente', texto: 'Asistente IA' }
  ];

  oscuro = signal(localStorage.getItem('tema') === 'oscuro');

  constructor(private router: Router) {

    this.aplicar();
    this.actualizarNavbar(this.router.url);

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(event => {
        this.actualizarNavbar(
          (event as NavigationEnd).urlAfterRedirects
        );

        this.mostrarNotificaciones.set(false);

        this.oscuro.set(localStorage.getItem('tema') === 'oscuro');
        this.aplicar();
      });
  }

  ngOnInit(): void {
    this.cargarNotificaciones();
  }

  obtenerRutaDashboard(): string {
    const rol = this.sesion.obtenerRol()?.toLowerCase();

    switch (rol) {
      case '1':
      case 'cliente':
        return '/cliente';

      case '2':
      case 'trabajador':
        return '/trabajador';

      case '3':
      case 'admin':
      case 'administrador':
        return '/admin';

      default:
        return '/login';
    }
  }

  cargarNotificaciones(): void {
    const usuarioId = this.sesion.obtenerUsuarioId();

    if (!usuarioId) {
      console.warn('No se encontró el ID del usuario en el token.');
      return;
    }

    this.cargando.set(true);

    this.notificacionService.obtenerNoLeidas(usuarioId).subscribe({
      next: (respuesta: Notificacion[]) => {
        this.notificaciones.set(respuesta);
        this.actualizarContador();
        this.cargando.set(false);
      },
      error: (error: unknown) => {
        console.error('Error al cargar notificaciones:', error);
        this.cargando.set(false);
      }
    });
  }

  actualizarContador(): void {
    this.cantidadNoLeidas.set(
      this.notificaciones().filter(n => !n.leida).length
    );
  }

  alternarNotificaciones(): void {
    const mostrar = !this.mostrarNotificaciones();

    this.mostrarNotificaciones.set(mostrar);

    if (mostrar) {
      this.cargarNotificaciones();
    }
  }

  marcarComoLeida(notificacion: Notificacion): void {
    if (notificacion.leida) return;

    this.notificacionService.marcarComoLeida(notificacion.id).subscribe({
      next: () => {
        this.notificaciones.update(lista =>
          lista.filter(n => n.id !== notificacion.id)
        );

        this.actualizarContador();
      },
      error: (error: unknown) => {
        console.error('Error al marcar como leída:', error);
      }
    });
  }

  marcarTodasComoLeidas(): void {
    const pendientes = this.notificaciones().filter(n => !n.leida);

    if (pendientes.length === 0) return;

    forkJoin(
      pendientes.map(n =>
        this.notificacionService.marcarComoLeida(n.id)
      )
    ).subscribe({
      next: () => {
        this.notificaciones.set([]);
        this.actualizarContador();
      },
      error: (error: unknown) => {
        console.error('Error al marcar todas como leídas:', error);
        this.cargarNotificaciones();
      }
    });
  }

  alternar(): void {
    this.oscuro.update(valor => !valor);

    localStorage.setItem(
      'tema',
      this.oscuro() ? 'oscuro' : 'claro'
    );

    this.aplicar();
  }

  private aplicar(): void {
    document.documentElement.dataset['theme'] =
      this.oscuro() ? 'dark' : 'light';
  }

  private actualizarNavbar(url: string): void {
    const rutasSinNavbar = [
      '/login',
      '/register',
      '/admin',
      '/trabajador',
      '/cliente'
    ];

    this.mostrarNavbar.set(
      !rutasSinNavbar.some(ruta =>
        url === ruta || url.startsWith(ruta + '/')
      )
    );
  }
}
