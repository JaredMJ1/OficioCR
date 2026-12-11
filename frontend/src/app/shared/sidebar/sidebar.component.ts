import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { SesionService } from '../../services/sesion.service';


interface OpcionMenu {
  nombre: string;
  icono: string;
  ruta: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {

  private sesion = inject(SesionService);
  private router = inject(Router);

  rol = this.sesion.obtenerRol();

  opciones: OpcionMenu[] = this.obtenerOpciones();

  private obtenerOpciones(): OpcionMenu[] {
    switch (this.rol) {
      case '1':
        return [
          { nombre: 'Inicio', icono: '🏠', ruta: '/cliente' },
          { nombre: 'Categorías', icono: '📁', ruta: '/categorias' },
          { nombre: 'Servicios', icono: '🛠️', ruta: '/buscar' },
          { nombre: 'Mis solicitudes', icono: '📁', ruta: '/solicitudCliente'},
          { nombre: 'Mensajes', icono: '💬', ruta: '/mensajes' }
        ];

      case '2':
        return [
          { nombre: 'Inicio', icono: '🏠', ruta: '/trabajador' },
          { nombre: 'Mis servicios', icono: '🛠️', ruta: '/servicios' },
          { nombre: 'Solicitudes', icono: '📋', ruta: '/solicitudes' },
          { nombre: 'Mensajes', icono: '💬', ruta: '/mensajes' }
        ];

      case '3':
        return [
          { nombre: 'Inicio', icono: '🏠', ruta: '/admin' },
          { nombre: 'Buscar servicios', icono: '🔎', ruta: '/servicios' },
          { nombre: 'Mis solicitudes', icono: '📋', ruta: '/solicitudes' },
          { nombre: 'Pagos', icono: '💳', ruta: '/pagos' },
          { nombre: 'Asistente IA', icono: '🤖', ruta: '/asistente' }
        ];

      default:
        return [];
    }
  }

  get nombre(): string {
    return this.sesion.obtenerNombre();
  }

  get inicial(): string {
    return this.nombre.charAt(0).toUpperCase();
  }

  get rolNombre(): string {
    switch (this.rol) {
      case '3': return 'Administrador';
      case '2': return 'Trabajador';
      case '1': return 'Cliente';
      default: return 'Usuario';
    }
  }

  cerrarSesion(): void {
    this.sesion.cerrarSesion();
    this.router.navigate(['/login']);
  }
}
