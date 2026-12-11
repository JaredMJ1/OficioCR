import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../../../shared/header/header.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { SesionService } from '../../../services/sesion.service';

@Component({
  selector: 'app-trabajador-dashboard',
  standalone: true,
  imports: [RouterLink, HeaderComponent, SidebarComponent],
  templateUrl: './trabajador-dashboard.component.html',
  styleUrl: './trabajador-dashboard.component.css'
})
export class TrabajadorDashboardComponent {

  private sesion = inject(SesionService);

  nombre = this.sesion.obtenerNombre();

  servicios = 0;
  solicitudes = 0;
  calificacion = '0.0';
}
