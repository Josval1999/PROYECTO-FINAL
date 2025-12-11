import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClienteInService, ClienteIn } from '../../services/clientein';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clientes.html',
  styleUrls: ['./clientes.css']
})
export class ClientesComponent implements OnInit {

  clientes: ClienteIn[] = [];
  clienteSeleccionado: ClienteIn = {} as ClienteIn;
  busqueda: string = '';

  constructor(private clienteService: ClienteInService) {}

  ngOnInit(): void {
    this.cargarClientes();
  }

  // ===== Listar clientes =====
  cargarClientes() {
    this.clienteService.listar().subscribe(data => this.clientes = data);
  }

  // ===== Crear o actualizar =====
  guardarCliente() {
    if(this.clienteSeleccionado.idCliente) {
      this.clienteService.actualizar(this.clienteSeleccionado.idCliente, this.clienteSeleccionado)
        .subscribe(() => { this.cargarClientes(); this.limpiarSeleccion(); });
    } else {
      // Generar un id temporal si no hay
      this.clienteSeleccionado.idCliente = Math.floor(Math.random()*10000);
      this.clienteService.crear(this.clienteSeleccionado)
        .subscribe(() => { this.cargarClientes(); this.limpiarSeleccion(); });
    }
  }

  // ===== Editar =====
  editar(cliente: ClienteIn) {
    this.clienteSeleccionado = { ...cliente };
  }

  // ===== Eliminar =====
  eliminar(cliente: ClienteIn) {
    if(confirm(`¿Eliminar cliente ${cliente.nombre}?`)) {
      this.clienteService.eliminar(cliente.idCliente)
        .subscribe(() => this.cargarClientes());
    }
  }

  // ===== Limpiar formulario =====
  limpiarSeleccion() {
    this.clienteSeleccionado = {} as ClienteIn;
  }

  // ===== Buscador =====
  get clientesFiltrados(): ClienteIn[] {
    const term = this.busqueda.toLowerCase();
    return this.clientes.filter(c =>
      (c.nombre || '').toLowerCase().includes(term) ||
      (c.ciudad || '').toLowerCase().includes(term) ||
      (c.genero || '').toLowerCase().includes(term) ||
      (c.edad?.toString() || '').includes(term)
    );
  }

}
