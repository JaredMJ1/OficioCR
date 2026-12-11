import { Routes } from '@angular/router';

import { CategoriasComponent } from './categorias/categorias.component';
import { LoginComponent } from './login/login.component';
import { authGuard } from './core/auth.guard';
import { ServiciosComponent } from './trabajador/servicios/servicios.component';
import { SolicitudesComponent } from './trabajador/solicitudes/solicitudes.component';
import { SolicitudesClienteComponent } from './cliente/solicitudes/SolicitudesCliente.component';
import { RegisterComponent } from './register/register.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'registro',
    component: RegisterComponent
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./dashboards/admin/admin-dashboard/admin-dashboard.component')
        .then(m => m.AdminDashboardComponent)
  },
  {
    path: 'trabajador',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./dashboards/trabajador/trabajador-dashboard/trabajador-dashboard.component')
        .then(m => m.TrabajadorDashboardComponent)
  },
  {
    path: 'cliente',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./dashboards/cliente/cliente-dashboard/cliente-dashboard.component')
        .then(m => m.ClienteDashboardComponent)
  },
  {
    path: 'categorias',
    canActivate: [authGuard],
    component: CategoriasComponent
  },
  {
    path: 'servicios',
    canActivate: [authGuard],
    component: ServiciosComponent
  },
  {
    path: 'solicitudes',
    canActivate: [authGuard],
    component: SolicitudesComponent
  },
  {
    path: 'solicitudCliente',
    canActivate: [authGuard],
    component: SolicitudesClienteComponent
  },
  {
    path: 'buscar',
    canActivate: [authGuard],
    title: 'Buscar servicios · OficioCR',
    loadComponent: () =>
      import('./pages/buscar.component')
        .then(m => m.BuscarComponent)
  },
  {
    path: 'trabajador/:id',
    canActivate: [authGuard],
    title: 'Perfil · OficioCR',
    loadComponent: () =>
      import('./pages/trabajador.component')
        .then(m => m.TrabajadorComponent)
  },
  {
    path: 'mensajes',
    canActivate: [authGuard],
    title: 'Mensajes · OficioCR',
    loadComponent: () =>
      import('./pages/mensajes.component')
        .then(m => m.MensajesComponent)
  },
  {
    path: 'solicitud',
    canActivate: [authGuard],
    title: 'Mi solicitud · OficioCR',
    loadComponent: () =>
      import('./pages/solicitud.component')
        .then(m => m.SolicitudComponent)
  },
  {
    path: 'pagos',
    canActivate: [authGuard],
    title: 'Pagos · OficioCR',
    loadComponent: () =>
      import('./pages/pagos.component')
        .then(m => m.PagosComponent)
  },
  {
    path: 'asistente',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./asistente/asistente.component')
        .then(m => m.AsistenteComponent)
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
