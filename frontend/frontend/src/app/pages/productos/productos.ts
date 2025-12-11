import { Component, OnInit } from '@angular/core';
import { ProductoInService, Producto } from '../../services/productoin';
import { NgFor, AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule, NgFor, AsyncPipe],
  templateUrl: './productos.html',
  styleUrls: ['./productos.css']
})
export class ProductosComponent implements OnInit {

  productos: Producto[] = [];
  productoSeleccionado: Producto = {} as Producto;
  busqueda: string = '';

  constructor(private productoinService: ProductoInService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productoinService.listar().subscribe(data => this.productos = data);
  }

  guardarProducto() {
    if (this.productoSeleccionado.idProducto && this.productos.some(p => p.idProducto === this.productoSeleccionado.idProducto)) {
      // Actualizar existente
      this.productoinService.actualizar(this.productoSeleccionado.idProducto, this.productoSeleccionado)
        .subscribe(() => {
          this.cargarProductos();
          this.limpiarSeleccion();
        });
    } else {
      // Crear nuevo -> asignar un id único
      const nuevoId = this.productos.length > 0 ? Math.max(...this.productos.map(p => p.idProducto || 0)) + 1 : 1;
      this.productoSeleccionado.idProducto = nuevoId;

      this.productoinService.crear(this.productoSeleccionado)
        .subscribe(() => {
          this.cargarProductos();
          this.limpiarSeleccion();
        });
    }
  }

  eliminar(producto: Producto) {
    if (producto.idProducto) {
      // Mensaje de confirmación
      const confirmacion = confirm(`¿Está seguro de eliminar el producto "${producto.nombre}"?`);
      if (!confirmacion) return;

      this.productoinService.eliminar(producto.idProducto)
        .subscribe(() => this.cargarProductos());
    }
  }

  editar(producto: Producto) {
    this.productoSeleccionado = { ...producto };
  }

  limpiarSeleccion() {
    this.productoSeleccionado = {} as Producto;
  }

  get productosFiltrados(): Producto[] {
    const term = this.busqueda.toLowerCase();
    return this.productos.filter(p =>
      (p.nombre?.toLowerCase().includes(term) || '') ||
      (p.codigo?.toLowerCase().includes(term) || '') ||
      (p.idProducto?.toString().includes(term))
    );
  }
}
