import { Component, inject } from '@angular/core';
import { SesionService } from '../../services/sesion.service';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [],
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css'
})
export class PerfilComponent {

  private sesion = inject(SesionService);

  nombre = this.sesion.obtenerNombre();
  correo = this.sesion.obtenerCorreo();
  telefono = this.sesion.obtenerTelefono();
  rol = this.sesion.obtenerRol();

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
}
