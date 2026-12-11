import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SesionService } from '../services/sesion.service';

export const authGuard: CanActivateFn = () => {
  const sesionService = inject(SesionService);
  const router = inject(Router);

  const token = sessionStorage.getItem('access_token');

  if (!token) {
    router.navigate(['/login']);
    return false;
  }

  // obtenerRol() también comprueba si el token expiró.
  if (!sesionService.obtenerRol()) {
    router.navigate(['/login']);
    return false;
  }

  return true;
};