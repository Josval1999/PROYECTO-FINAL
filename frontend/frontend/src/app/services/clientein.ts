import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

export interface ClienteIn {
  idCliente: number;
  nombre: string;
  ciudad: string;
  edad: number;
  genero: string;
  fechaRegistro: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClienteInService {

  private baseUrl = 'http://localhost:8081/staging/clientes';

  constructor(private http: HttpClient) {}

  listar(): Observable<ClienteIn[]> {
    return this.http.get<ClienteIn[]>(this.baseUrl);
  }

  obtener(id: number): Observable<ClienteIn> {
    return this.http.get<ClienteIn>(`${this.baseUrl}/${id}`);
  }

  crear(cliente: ClienteIn): Observable<ClienteIn> {
    return this.http.post<ClienteIn>(this.baseUrl, cliente);
  }

  actualizar(id: number, cliente: ClienteIn): Observable<ClienteIn> {
    return this.http.put<ClienteIn>(`${this.baseUrl}/${id}`, cliente);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  /**
   * Método que muestra un mensaje de confirmación y solo elimina si el usuario acepta.
   * Esto NO se puede hacer directamente dentro del método eliminar(), así que se usa aparte.
   */
  eliminarConfirmado(id: number): Observable<void> {
    const confirmado = confirm("¿Estás seguro de eliminar este cliente?");
    return confirmado ? this.eliminar(id) : of();
  }

  upsert(id: number, cliente: ClienteIn): Observable<ClienteIn> {
    return this.http.put<ClienteIn>(`${this.baseUrl}/upsert/${id}`, cliente);
  }

}
