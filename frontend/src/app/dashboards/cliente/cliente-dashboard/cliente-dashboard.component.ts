import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../../../shared/header/header.component';
import { SidebarComponent } from '../../../shared/sidebar/sidebar.component';
import { SesionService } from '../../../services/sesion.service';

@Component({
  selector: 'app-cliente-dashboard',
  standalone: true,
  imports: [RouterLink, HeaderComponent, SidebarComponent],
  templateUrl: './cliente-dashboard.component.html',
  styleUrl: './cliente-dashboard.component.css'
})
export class ClienteDashboardComponent {

  private sesion = inject(SesionService);

  nombre = this.sesion.obtenerNombre();

  solicitudes = 0;
  mensajes = 0;
  pagos = 0;
}
