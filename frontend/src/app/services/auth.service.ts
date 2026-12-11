import { Injectable } from '@angular/core';
import { LoginRequest } from '../interfaces/login-request';
import { LoginResponse } from '../interfaces/LoginResponse';

interface RegistroRequest {
  nombre: string;
  correo: string;
  telefono: string;
  password: string;
  rol_id: number;
  activo: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private url = 'http://localhost:8081/api/v1/auth';

  async login(datos: LoginRequest): Promise<LoginResponse> {
    const respuesta = await fetch(`${this.url}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(datos)
    });

    if (!respuesta.ok) {
      const error = await respuesta.text();
      throw new Error(error || String(respuesta.status));
    }

    return await respuesta.json();
  }

  async registrar(datos: RegistroRequest): Promise<void> {
    const respuesta = await fetch(`${this.url}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(datos)
    });

    if (!respuesta.ok) {
      const error = await respuesta.text();
      throw new Error(error || String(respuesta.status));
    }
  }
}
