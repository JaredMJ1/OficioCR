import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  cargando = false;
  mensajeError = '';
  mensajeExito = '';
  mostrarPassword = false;

  formulario = {
    nombre: '',
    correo: '',
    telefono: '',
    password: '',
    confirmarPassword: '',
    rol_id: 1,
    activo: true
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  seleccionarRol(rol: number): void {
    this.formulario.rol_id = rol;
  }

  async registrar(): Promise<void> {
    if (this.cargando) return;

    this.mensajeError = '';
    this.mensajeExito = '';

    const nombre = this.formulario.nombre.trim();
    const correo = this.formulario.correo.trim();
    const telefono = this.formulario.telefono.trim();

    if (!nombre || !correo || !telefono || !this.formulario.password || !this.formulario.confirmarPassword) {
      this.mensajeError = 'Completa todos los campos.';
      return;
    }

    if (!correo.includes('@')) {
      this.mensajeError = 'Ingresa un correo electrónico válido.';
      return;
    }

    if (this.formulario.password.length < 8) {
      this.mensajeError = 'La contraseña debe tener al menos 8 caracteres.';
      return;
    }

    if (this.formulario.password !== this.formulario.confirmarPassword) {
      this.mensajeError = 'Las contraseñas no coinciden.';
      return;
    }

    if (![1, 2].includes(this.formulario.rol_id)) {
      this.mensajeError = 'Selecciona un tipo de cuenta válido.';
      return;
    }

    this.cargando = true;

    const datos = {
      nombre,
      correo,
      telefono,
      password: this.formulario.password,
      rol_id: this.formulario.rol_id,
      activo: true
    };

    try {
      await this.authService.registrar(datos);

      this.mensajeExito = '¡Tu cuenta se creó correctamente!';

      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 1500);

    } catch (error: any) {
      console.error('Error al registrar:', error);

      this.mensajeError =
        error?.error?.message ||
        error?.error?.mensaje ||
        'No se pudo crear la cuenta. Verifica los datos e inténtalo nuevamente.';

    } finally {
      this.cargando = false;
    }
  }
}
