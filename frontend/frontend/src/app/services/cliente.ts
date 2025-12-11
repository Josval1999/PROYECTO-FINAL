import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ClienteIn {
  idCliente: number;
  nombre: string;
  ciudad: string;
  edad: number;
  genero: string;
  fechaRegistro: string;
}

export interface ClientesPorCiudad {
  ciudad: string;
  total: number;
}

export interface ClientesPorGenero {
  genero: string;
  total: number;
}

@Injectable({ providedIn: 'root' })
export class ClienteService {

  private baseUrl = 'http://localhost:8081/clientes';
  private baseUrl2 ='http://localhost:8081/staging/clientes';

  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS'
    })
  };

  constructor(private http: HttpClient) {}

  // ================================
  // CRUD CLIENTES
  // ================================

  listar(): Observable<ClienteIn[]> {
    return this.http.get<ClienteIn[]>(this.baseUrl, this.httpOptions);
  }

  obtener(idCliente: number): Observable<ClienteIn> {
    return this.http.get<ClienteIn>(`${this.baseUrl}/${idCliente}`, this.httpOptions);
  }

  crear(c: ClienteIn): Observable<ClienteIn> {
    return this.http.post<ClienteIn>(this.baseUrl2, c, this.httpOptions);
  }

  actualizar(idCliente: number, c: ClienteIn): Observable<ClienteIn> {
    return this.http.put<ClienteIn>(`${this.baseUrl2}/${idCliente}`, c, this.httpOptions);
  }

  eliminar(idCliente: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${idCliente}`, this.httpOptions);
  }

  // ================================
  // ESTADÍSTICAS
  // ================================

  listarPorCiudad(): Observable<ClientesPorCiudad[]> {
    return this.http.get<ClientesPorCiudad[]>(`${this.baseUrl}/estadisticas/ciudad`, this.httpOptions);
  }

  listarPorGenero(): Observable<ClientesPorGenero[]> {
    return this.http.get<ClientesPorGenero[]>(`${this.baseUrl}/estadisticas/genero`, this.httpOptions);
  }

  listarDesde(fecha: string): Observable<ClienteIn[]> {
    return this.http.get<ClienteIn[]>(`${this.baseUrl}/desde/${fecha}`, this.httpOptions);
  }
}
