import { Injectable } from '@angular/core';

interface TokenPayload {
  sub?: string;
  rol?: string;
  usuarioId?: number;
  nombre?: string;
  correo?: string;
  telefono?: string;
  exp?: number;
}

@Injectable({
  providedIn: 'root'
})
export class SesionService {

  private obtenerPayload(): TokenPayload | null {
    const token = sessionStorage.getItem('access_token');

    if (!token) {
      return null;
    }

    try {
      const payload = JSON.parse(
        atob(token.split('.')[1])
      ) as TokenPayload;

      if (payload.exp && payload.exp * 1000 <= Date.now()) {
        this.cerrarSesion();
        return null;
      }

      return payload;
    } catch {
      this.cerrarSesion();
      return null;
    }
  }

  obtenerUsuarioId(): number | null {
    return this.obtenerPayload()?.usuarioId ?? null;
  }

  obtenerRol(): string {
    return this.obtenerPayload()?.rol ?? '';
  }

  obtenerNombre(): string {
    const payload = this.obtenerPayload();
    return payload?.nombre ?? payload?.sub ?? 'Usuario';
  }

  obtenerCorreo(): string {
    return this.obtenerPayload()?.correo ?? '';
  }

  obtenerTelefono(): string {
    return this.obtenerPayload()?.telefono ?? '';
  }

  cerrarSesion(): void {
    sessionStorage.removeItem('access_token');
  }
}
