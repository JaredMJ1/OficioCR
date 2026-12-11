import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  correo = '';
  password = '';
  mostrarPassword = false;
  cargando = false;
  mensajeError = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  async iniciarSesion() {
    this.mensajeError = '';

    if (!this.correo.trim() || !this.password.trim()) {
      this.mensajeError = 'Por favor, complete todos los campos.';
      return;
    }
    this.cargando = true;

    try {
      const respuesta = await this.authService.login({
        correo: this.correo.trim(),
        password: this.password
      });
      if (!respuesta.access_token) {
        this.mensajeError = 'El servidor de devolvio el token';
        return;
      }

      sessionStorage.setItem('access_token', respuesta.access_token);

      sessionStorage.setItem('access_token', respuesta.access_token);

      const payload = JSON.parse(atob(respuesta.access_token.split('.')[1]));
      const rol = payload.rol;

      switch (rol) {
        case '3':
          await this.router.navigate(['/admin']);
          break;
        case '2':
          await this.router.navigate(['/trabajador']);
          break;
        case '1':
          await this.router.navigate(['/cliente']);
          break;
        default:
          this.mensajeError = 'El usuario no tiene un rol válido.';
          sessionStorage.removeItem('access_token');
      }
      console.log(rol);
      
    } catch (error) {
      if (error instanceof Error && error.message === '401') {
        this.mensajeError = 'Correo o contraseña incorrectos.';
      } else {
        this.mensajeError = 'Ocurrió un error al iniciar sesión. Por favor, inténtelo de nuevo más tarde.';
      }
    } finally {
      this.cargando = false;
    }
  }
}
