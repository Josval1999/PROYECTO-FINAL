import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Venta {
  idVenta: number;
  idCliente: number;
  productoId?: number;
  productoNombre: string;
  cantidad: number;
  precioUnitario: number;
  fechaVenta: string;
  sucursal: string;
}

@Injectable({
  providedIn: 'root'
})
export class VentasInService {

  private baseUrl = 'http://localhost:8081/staging/ventas';

  constructor(private http: HttpClient) {}

  listar(): Observable<Venta[]> {
    return this.http.get<Venta[]>(this.baseUrl);
  }

  crear(venta: Venta): Observable<Venta> {
    return this.http.post<Venta>(this.baseUrl, venta);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
