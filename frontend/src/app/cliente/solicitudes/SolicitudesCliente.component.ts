import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServicioResumen, Solicitud } from '../../interfaces/solicitud';
import { SolicitudesService } from '../../services/solicitudes.service';


@Component({
  selector: 'app-solicitudes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './solicitudes.component.html',
  styleUrl: './solicitudes.component.css'
})
export class SolicitudesClienteComponent implements OnInit {

  servicios: ServicioResumen[] = [];
  solicitudes: Solicitud[] = [];

  usuarioId = 0;

  cargandoServicios = true;
  cargandoSolicitudes = true;
  guardando = false;

  mostrarFormulario = false;
  servicioSeleccionado: ServicioResumen | null = null;

  error = '';
  mensaje = '';

  fechaMinima = new Date(
    Date.now() - new Date().getTimezoneOffset() * 60000
  ).toISOString().split('T')[0];

  nuevaSolicitud = {
    descripcion: '',
    direccion: '',
    fechaSolicitada: ''
  };

  constructor(private solicitudesService: SolicitudesService) {}

  ngOnInit(): void {
    this.obtenerUsuarioId();
    this.cargarServicios();
    this.cargarSolicitudes();
  }

  obtenerUsuarioId(): void {
    const token = sessionStorage.getItem('access_token');

    if (!token) {
      this.error = 'No se encontró una sesión activa.';
      return;
    }

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      this.usuarioId = Number(payload.usuarioId) || 0;

      if (!this.usuarioId) {
        this.error = 'No se pudo identificar al cliente.';
      }
    } catch {
      this.error = 'No se pudo leer la sesión del usuario.';
    }
  }

  cargarServicios(): void {
    this.cargandoServicios = true;

    this.solicitudesService.obtenerServicios().subscribe({
      next: respuesta => {
        this.servicios = respuesta.filter(servicio =>
          servicio.activo !== false
        );
        this.cargandoServicios = false;
      },
      error: () => {
        this.error = 'No se pudieron cargar los servicios.';
        this.cargandoServicios = false;
      }
    });
  }

  cargarSolicitudes(): void {
    this.cargandoSolicitudes = true;

    this.solicitudesService.obtenerSolicitudes().subscribe({
      next: respuesta => {
        this.solicitudes = respuesta.filter(solicitud =>
          Number(solicitud.clienteId) === this.usuarioId &&
          solicitud.activo !== false
        );

        this.cargandoSolicitudes = false;
      },
      error: () => {
        this.error = 'No se pudieron cargar tus solicitudes.';
        this.cargandoSolicitudes = false;
      }
    });
  }

  abrirFormulario(servicio: ServicioResumen): void {
    this.servicioSeleccionado = servicio;

    this.nuevaSolicitud = {
      descripcion: '',
      direccion: '',
      fechaSolicitada: ''
    };

    this.error = '';
    this.mensaje = '';
    this.mostrarFormulario = true;
  }

  cerrarFormulario(): void {
    this.mostrarFormulario = false;
    this.servicioSeleccionado = null;
  }

  crearSolicitud(): void {
    if (!this.servicioSeleccionado || !this.usuarioId) {
      this.error = 'No se pudo identificar el cliente o el servicio.';
      return;
    }

    if (
      !this.nuevaSolicitud.descripcion.trim() ||
      !this.nuevaSolicitud.direccion.trim() ||
      !this.nuevaSolicitud.fechaSolicitada
    ) {
      this.error = 'Completá todos los campos.';
      return;
    }

    if (this.nuevaSolicitud.fechaSolicitada < this.fechaMinima) {
      this.error = 'La fecha no puede ser anterior a hoy.';
      return;
    }

    const solicitud: Solicitud = {
      clienteId: this.usuarioId,
      servicioId: this.servicioSeleccionado.id,
      estadoSolicitudId: 1,
      descripcion: this.nuevaSolicitud.descripcion.trim(),
      direccion: this.nuevaSolicitud.direccion.trim(),
      fechaSolicitada: this.nuevaSolicitud.fechaSolicitada,
      activo: true
    };

    this.guardando = true;
    this.error = '';

    this.solicitudesService.crearSolicitud(solicitud).subscribe({
      next: () => {
        this.guardando = false;
        this.cerrarFormulario();
        this.mensaje = 'La solicitud se creó correctamente.';
        this.cargarSolicitudes();
      },
      error: respuesta => {
        this.guardando = false;
        this.error = respuesta.error?.message ||
          'No se pudo crear la solicitud.';
      }
    });
  }

  obtenerNombreServicio(servicioId: number): string {
    return this.servicios.find(servicio =>
      Number(servicio.id) === Number(servicioId)
    )?.nombre || `Servicio #${servicioId}`;
  }

  obtenerEstado(estadoId: number): string {
    const estados: Record<number, string> = {
      1: 'Pendiente',
      2: 'Aceptada',
      3: 'Rechazada',
      4: 'En proceso',
      5: 'Completada',
      6: 'Cancelada'
    };

    return estados[estadoId] || 'Desconocido';
  }

  obtenerClaseEstado(estadoId: number): string {
    const clases: Record<number, string> = {
      1: 'pendiente',
      2: 'aceptada',
      3: 'rechazada',
      4: 'proceso',
      5: 'completada',
      6: 'cancelada'
    };

    return clases[estadoId] || '';
  }
}
