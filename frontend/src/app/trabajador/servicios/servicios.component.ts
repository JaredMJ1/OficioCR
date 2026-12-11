import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Servicio } from '../../interfaces/servicio';
import { Categoria } from '../../interfaces/Categoria';
import { ServiciosService } from '../../services/servicios.service';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './servicios.component.html',
  styleUrl: './servicios.component.css'
})
export class ServiciosComponent implements OnInit {

  servicios: Servicio[] = [];
  categorias: Categoria[] = [];

  servicioSeleccionado: Servicio = this.nuevoServicio();

  busqueda = '';
  mostrarFormulario = false;
  editando = false;
  cargando = false;

  mensaje = '';
  tipoMensaje: 'success' | 'error' = 'success';

  constructor(private serviciosService: ServiciosService) { }

  ngOnInit(): void {
    this.cargarCategorias();
    this.cargarServicios();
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

  nuevoServicio(): Servicio {
    return {
      trabajadorId: this.obtenerTrabajadorId(),
      categoriaId: 0,
      nombre: '',
      descripcion: '',
      precio: 0,
      zona: '',
      activo: true
    };
  }

  cargarServicios(): void {
    this.cargando = true;

    const trabajadorId = this.obtenerTrabajadorId();

    if (!trabajadorId) {
      this.mostrarMensaje('No se pudo identificar al trabajador autenticado.', 'error');
      this.cargando = false;
      return;
    }

    this.serviciosService.obtenerServicios().subscribe({
      next: (respuesta) => {
        console.log('ID del trabajador:', trabajadorId);
        console.log('Servicios recibidos:', respuesta);

        this.servicios = respuesta.filter(servicio =>
          Number(servicio.trabajadorId) === trabajadorId &&
          servicio.activo !== false
        );
        console.log('Servicios filtrados:', this.servicios)
        this.cargando = false;
      },
      error: () => {
        this.mostrarMensaje('No se pudieron cargar los servicios.', 'error');
        this.cargando = false;
      }
    });
  }

  cargarCategorias(): void {
    this.serviciosService.obtenerCategorias().subscribe({
      next: (respuesta) => {
        this.categorias = respuesta;
      },
      error: () => {
        this.mostrarMensaje('No se pudieron cargar las categorías.', 'error');
      }
    });
  }

  abrirFormulario(): void {
    this.servicioSeleccionado = this.nuevoServicio();
    this.editando = false;
    this.mostrarFormulario = true;
    this.mensaje = '';
  }

  editarServicio(servicio: Servicio): void {
    this.servicioSeleccionado = { ...servicio };
    this.editando = true;
    this.mostrarFormulario = true;
    this.mensaje = '';
  }

  cerrarFormulario(): void {
    this.mostrarFormulario = false;
    this.servicioSeleccionado = this.nuevoServicio();
    this.editando = false;
  }

  guardarServicio(): void {
    if (
      !this.servicioSeleccionado.trabajadorId ||
      !this.servicioSeleccionado.categoriaId ||
      !this.servicioSeleccionado.nombre.trim() ||
      !this.servicioSeleccionado.descripcion.trim() ||
      !this.servicioSeleccionado.zona.trim() ||
      this.servicioSeleccionado.precio <= 0
    ) {
      this.mostrarMensaje('Completa todos los campos correctamente.', 'error');
      return;
    }

    const datos: Servicio = {
      ...this.servicioSeleccionado,
      nombre: this.servicioSeleccionado.nombre.trim(),
      descripcion: this.servicioSeleccionado.descripcion.trim(),
      zona: this.servicioSeleccionado.zona.trim()
    };

    if (this.editando && datos.id) {
      this.serviciosService.actualizarServicio(datos.id, datos).subscribe({
        next: () => {
          this.mostrarMensaje('Servicio actualizado correctamente.', 'success');
          this.cerrarFormulario();
          this.cargarServicios();
        },
        error: () => {
          this.mostrarMensaje('No se pudo actualizar el servicio.', 'error');
        }
      });
    } else {
      this.serviciosService.crearServicio(datos).subscribe({
        next: () => {
          this.mostrarMensaje('Servicio publicado correctamente.', 'success');
          this.cerrarFormulario();
          this.cargarServicios();
        },
        error: () => {
          this.mostrarMensaje('No se pudo publicar el servicio.', 'error');
        }
      });
    }
  }

  eliminarServicio(id?: number): void {
    if (!id) {
      return;
    }

    if (!confirm('¿Deseas desactivar este servicio?')) {
      return;
    }

    this.serviciosService.eliminarServicio(id).subscribe({
      next: () => {
        this.mostrarMensaje('Servicio desactivado correctamente.', 'success');
        this.cargarServicios();
      },
      error: () => {
        this.mostrarMensaje('No se pudo desactivar el servicio.', 'error');
      }
    });
  }

  obtenerNombreCategoria(id: number): string {
    return this.categorias.find(
      categoria => categoria.id === id
    )?.nombre ?? 'Sin categoría';
  }

  get serviciosFiltrados(): Servicio[] {
    const termino = this.busqueda.toLowerCase().trim();

    if (!termino) {
      return this.servicios;
    }

    return this.servicios.filter(servicio =>
      servicio.nombre.toLowerCase().includes(termino) ||
      servicio.descripcion.toLowerCase().includes(termino) ||
      servicio.zona.toLowerCase().includes(termino) ||
      this.obtenerNombreCategoria(servicio.categoriaId)
        .toLowerCase().includes(termino)
    );
  }

  private mostrarMensaje(
    texto: string,
    tipo: 'success' | 'error'
  ): void {
    this.mensaje = texto;
    this.tipoMensaje = tipo;
  }
}
