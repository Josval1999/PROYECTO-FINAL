import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

export interface Producto {
  idProducto?: number;
  codigo?: string;
  nombre?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductoInService {

  private baseUrl = 'http://localhost:8081/staging/productos';

  constructor(private http: HttpClient) {}

  listar(): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.baseUrl}`);
  }

  obtener(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.baseUrl}/${id}`);
  }

  crear(producto: Producto): Observable<Producto> {
    return this.http.post<Producto>(`${this.baseUrl}`, producto);
  }

  actualizar(id: number, producto: Producto): Observable<Producto> {
    return this.http.put<Producto>(`${this.baseUrl}/${id}`, producto);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  /**
   * Método con confirmación antes de eliminar.
   */
  eliminarConfirmado(id: number): Observable<void> {
    const confirmado = confirm("¿Estás seguro de eliminar este producto?");
    return confirmado ? this.eliminar(id) : of();
  }

  upsert(id: number, producto: Producto): Observable<Producto> {
    return this.http.put<Producto>(`${this.baseUrl}/upsert/${id}`, producto);
  }
}
