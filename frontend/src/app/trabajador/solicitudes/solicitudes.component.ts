import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ServicioResumen, Solicitud } from '../../interfaces/solicitud';
import { SolicitudesService } from '../../services/solicitudes.service';

@Component({
  selector: 'app-solicitudes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './solicitudes.component.html',
  styleUrl: './solicitudes.component.css'
})
export class SolicitudesComponent implements OnInit {

  solicitudes: Solicitud[] = [];
  servicios: ServicioResumen[] = [];

  solicitudSeleccionada: Solicitud | null = null;

  cargando = false;
  mostrarDetalle = false;

  mensaje = '';
  tipoMensaje: 'success' | 'error' = 'success';

  filtroEstado = 'TODOS';

  constructor(private solicitudesService: SolicitudesService) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  obtenerTrabajadorId(): number {
    const token = sessionStorage.getItem('access_token');

    if (!token) {
      return 0;
    }

    try {
      const payload = JSON.parse(
        atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))
      );

      return Number(payload.usuarioId) || 0;
    } catch {
      return 0;
    }
  }

  cargarDatos(): void {
    const trabajadorId = this.obtenerTrabajadorId();

    if (!trabajadorId) {
      this.mostrarMensaje(
        'No se pudo identificar al trabajador autenticado.',
        'error'
      );
      return;
    }

    this.cargando = true;

    this.solicitudesService.obtenerServicios().subscribe({
      next: (servicios) => {
        this.servicios = servicios.filter(servicio =>
          Number(servicio.trabajadorId) === trabajadorId &&
          servicio.activo !== false
        );

        this.cargarSolicitudes();
      },
      error: () => {
        this.mostrarMensaje('No se pudieron cargar tus servicios.', 'error');
        this.cargando = false;
      }
    });
  }

  cargarSolicitudes(): void {
    const serviciosIds = this.servicios.map(servicio =>
      Number(servicio.id)
    );

    this.solicitudesService.obtenerSolicitudes().subscribe({
      next: (respuesta) => {
        this.solicitudes = respuesta.filter(solicitud =>
          serviciosIds.includes(Number(solicitud.servicioId)) &&
          solicitud.activo !== false
        );

        this.cargando = false;
      },
      error: () => {
        this.mostrarMensaje('No se pudieron cargar las solicitudes.', 'error');
        this.cargando = false;
      }
    });
  }

  obtenerNombreServicio(servicioId: number): string {
    return this.servicios.find(
      servicio => Number(servicio.id) === Number(servicioId)
    )?.nombre ?? 'Servicio no encontrado';
  }

  obtenerNombreEstado(estadoId: number): string {
    const estados: Record<number, string> = {
      1: 'Pendiente',
      2: 'Aceptada',
      3: 'Rechazada',
      4: 'En proceso',
      5: 'Completada',
      6: 'Cancelada'
    };

    return estados[estadoId] ?? 'Desconocido';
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

    return clases[estadoId] ?? '';
  }

  get solicitudesFiltradas(): Solicitud[] {
    if (this.filtroEstado === 'TODOS') {
      return this.solicitudes;
    }

    return this.solicitudes.filter(
      solicitud => solicitud.estadoSolicitudId === Number(this.filtroEstado)
    );
  }

  abrirDetalle(solicitud: Solicitud): void {
    this.solicitudSeleccionada = { ...solicitud };
    this.mostrarDetalle = true;
  }

  cerrarDetalle(): void {
    this.mostrarDetalle = false;
    this.solicitudSeleccionada = null;
  }

  cambiarEstado(solicitud: Solicitud, nuevoEstado: number): void {
    if (!solicitud.id) {
      return;
    }

    const solicitudActualizada: Solicitud = {
      ...solicitud,
      estadoSolicitudId: nuevoEstado
    };

    this.solicitudesService.actualizarSolicitud(
      solicitud.id,
      solicitudActualizada
    ).subscribe({
      next: (respuesta) => {
        this.mostrarMensaje(
          'Estado de la solicitud actualizado correctamente.',
          'success'
        );

        this.solicitudes = this.solicitudes.map(item =>
          item.id === solicitud.id ? respuesta : item
        );

        if (this.solicitudSeleccionada?.id === solicitud.id) {
          this.solicitudSeleccionada = respuesta;
        }
      },
      error: () => {
        this.mostrarMensaje(
          'No se pudo actualizar el estado de la solicitud.',
          'error'
        );
      }
    });
  }

  aceptarSolicitud(solicitud: Solicitud): void {
    if (confirm('¿Deseas aceptar esta solicitud?')) {
      this.cambiarEstado(solicitud, 2);
    }
  }

  rechazarSolicitud(solicitud: Solicitud): void {
    if (confirm('¿Deseas rechazar esta solicitud?')) {
      this.cambiarEstado(solicitud, 3);
    }
  }

  iniciarServicio(solicitud: Solicitud): void {
    this.cambiarEstado(solicitud, 4);
  }

  completarServicio(solicitud: Solicitud): void {
    if (confirm('¿Confirmas que el servicio fue completado?')) {
      this.cambiarEstado(solicitud, 5);
    }
  }

  private mostrarMensaje(
    texto: string,
    tipo: 'success' | 'error'
  ): void {
    this.mensaje = texto;
    this.tipoMensaje = tipo;
  }
}
