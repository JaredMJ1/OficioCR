import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Categoria } from '../interfaces/Categoria';
import { CategoriaService } from '../services/categoria.service';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './categorias.component.html',
  styleUrl: './categorias.component.css'
})
export class CategoriasComponent {
  categorias: Categoria[] = [];
  busqueda = '';
  cargando = false;
  guardado = false;
  mensaje = '';
  error = '';

  mostrarFormulario = false;
  categoriaEditado: number | null = null;

  formulario = {
    nombre: '',
    descripcion: ''
  };

  constructor(private categoriasService: CategoriaService) { }
  ngOnInit() {
    this.cargarCategorias();
  }

  async cargarCategorias() {
    this.cargando = true;
    this.error = '';
    try {
      this.categorias = await this.categoriasService.obtenerCategorias();
    } catch (error) {
      this.error = 'Error al cargar las categorías';
    } finally {
      this.cargando = false;
    }
  }

  get esAdministrador(): boolean {
    const token = sessionStorage.getItem('access_token');

    if (!token) {
      return false;
    }

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return String(payload.rol) === '3';
    } catch (error) {
      return false;
    }
  }

  get categoriasFiltradas(): Categoria[] {
    const texto = this.busqueda.toLowerCase().trim();
    return this.categorias.filter(categoria => categoria.nombre.toLowerCase().includes(texto)
      || (categoria.descripcion ?? '').toLowerCase().includes(texto)
    );
  }

  async nuevaCategoria() {
    if (!this.esAdministrador) return;
    this.mostrarFormulario = true;
    this.categoriaEditado = null;
    this.formulario = {
      nombre: '',
      descripcion: ''
    };
    this.mostrarFormulario = true;
    this.error = '';
    this.mensaje = '';
  }

  async editarCategoria(categoria: Categoria) {
    if (!this.esAdministrador) return;
    this.categoriaEditado = categoria.id;
    this.formulario = {
      nombre: categoria.nombre,
      descripcion: categoria.descripcion || ''
    };
    this.mostrarFormulario = true;
    this.error = '';
    this.mensaje = '';
  }

  cancelar(): void {
    this.mostrarFormulario = false;
    this.categoriaEditado = null;
  }

  async guardarCategoria() {
    if (!this.esAdministrador || this.guardado) return;

    const nombre = this.formulario.nombre.trim() ?? '';
    const descripcion = this.formulario.descripcion.trim() ?? '';

    if (!nombre || !descripcion) {
      this.error = 'Por favor, complete todos los campos.';
      return;
    }

    this.guardado = true;
    this.error = '';
    this.mensaje = '';

    const datos = {
      nombre: nombre,
      descripcion: descripcion
    };

    try {
      if (this.categoriaEditado !== null) {
        await this.categoriasService.actualizarCategoria(
          this.categoriaEditado,
          datos
        );
        this.mensaje = 'Categoría actualizada correctamente.';
      } else {
        await this.categoriasService.crearCategoria(datos);
        this.mensaje = 'Categoría creada correctamente.';
      }
      this.mostrarFormulario = false;
      this.categoriaEditado = null;

      await this.cargarCategorias();
    } catch (error) {
      this.error = 'Error al guardar la categoría';
    } finally {
      this.guardado = false;
    }
  }
}
