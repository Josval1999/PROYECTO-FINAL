import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface VentasPorSucursal {
  sucursal: string | null;
  cantidadVentas: number;
  totalVenta: number | null;
}

export interface VentasPorProducto {
  productoNombre: string;
  cantidadVentas: number;
  totalVenta: number;
}

export interface VentasPorMes {
  mes: number;
  totalVenta: number;
}

export interface TopCliente {
  nombre: string;
  totalVenta: number | null;
}

@Injectable({
  providedIn: 'root'
})
export class VentasService {
  private baseUrl = 'http://localhost:8081/analitica';

  constructor(private http: HttpClient) { }

  totalVentas(): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/ventas/total`);
  }

  ventasPorSucursal(): Observable<VentasPorSucursal[]> {
    return this.http.get<VentasPorSucursal[]>(`${this.baseUrl}/ventas/por-sucursal`);
  }

  ventasPorProducto(): Observable<VentasPorProducto[]> {
    return this.http.get<VentasPorProducto[]>(`${this.baseUrl}/ventas/por-producto`);
  }

  ventasPorMes(anio: number): Observable<VentasPorMes[]> {
    return this.http.get<VentasPorMes[]>(`${this.baseUrl}/ventas/por-mes?anio=${anio}`);
  }

  topClientes(limite: number = 5): Observable<TopCliente[]> {
    return this.http.get<TopCliente[]>(`${this.baseUrl}/clientes/top?limite=${limite}`);
  }
}
