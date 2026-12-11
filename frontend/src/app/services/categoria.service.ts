import { Injectable } from '@angular/core';
import { Categoria } from '../interfaces/Categoria';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {

  private url = 'http://localhost:8081/api/v1/categorias';

  private getHeaders(): HeadersInit {
    const token = sessionStorage.getItem('access_token');

    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token ?? ''}`
    };
  }

  async obtenerCategorias(): Promise<any> {
    const respuesta = await fetch(this.url, {
      headers: this.getHeaders()
    });
    if(!respuesta.ok) {
      throw new Error('Error al obtener las categorías');
    }
    return respuesta.json();
  }
  async obtenerCategoriasId(id: number): Promise<any> {
    const respuesta = await fetch(`${this.url}/${id}`, {
      headers: this.getHeaders()
    });
    if(!respuesta.ok) {
      throw new Error('Error al obtener la categoría');
    }
    return respuesta.json();
  }
  async crearCategoria(datos: Omit<Categoria, 'id'>): Promise<Categoria> {
    const repuestas = await fetch(this.url, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(datos)
    });
    if(!repuestas.ok) {
      throw new Error('Error al crear la categoría');
    }
    return repuestas.json();
  }
  async actualizarCategoria(id: number, datos: Omit<Categoria, 'id'>): Promise<Categoria> {
    const respuesta = await fetch(`${this.url}/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(datos)
    });
    if(!respuesta.ok) {
      throw new Error('Error al actualizar la categoría');
    }
    return respuesta.json();
  }
}
