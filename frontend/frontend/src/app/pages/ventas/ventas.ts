import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { VentasInService, Venta } from '../../services/ventasin';
import { ClienteInService, ClienteIn } from '../../services/clientein';
import { ProductoInService, Producto } from '../../services/productoin';

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ventas.html',
  styleUrls: ['./ventas.css']
})
export class VentasComponent implements OnInit {

  ventas: Venta[] = [];
  ventaSeleccionada: Partial<Venta> = {}; // usamos Partial para evitar errores TS al inicializar

  clientes: ClienteIn[] = [];
  productos: Producto[] = [];

  clientesFiltrados: ClienteIn[] = [];
  productosFiltrados: Producto[] = [];

  textoBusquedaCliente = "";
  textoBusquedaProducto = "";
  busqueda = "";

  mostrarModalClientes = false;
  mostrarModalProductos = false;

  constructor(
    private ventasService: VentasInService,
    private clienteService: ClienteInService,
    private productoService: ProductoInService
  ) {}

  ngOnInit(): void {
    this.cargarVentas();
    this.cargarClientes();
    this.cargarProductos();
  }

  // ======================
  // Cargar Datos
  // ======================
  cargarVentas() {
    this.ventasService.listar()
      .subscribe(data => {
        this.ventas = data || [];
      }, err => {
        console.error("Error cargando ventas:", err);
      });
  }

  cargarClientes() {
    this.clienteService.listar()
      .subscribe(data => {
        this.clientes = data || [];
        this.clientesFiltrados = [...this.clientes];
      }, err => {
        console.error("Error cargando clientes:", err);
      });
  }

  cargarProductos() {
    this.productoService.listar()
      .subscribe(data => {
        this.productos = data || [];
        this.productosFiltrados = [...this.productos];
      }, err => {
        console.error("Error cargando productos:", err);
      });
  }

  // ======================
  // BUSCAR CLIENTE
  // ======================
  busCliente() {
    const t = this.textoBusquedaCliente.toLowerCase();
    this.clientesFiltrados = this.clientes.filter(c =>
      (c.nombre || '').toLowerCase().includes(t) ||
      (c.ciudad || '').toLowerCase().includes(t) ||
      c.idCliente.toString().includes(t)
    );
  }

  // ======================
  // BUSCAR PRODUCTO
  // ======================
  busProducto() {
    const t = this.textoBusquedaProducto.toLowerCase();
    this.productosFiltrados = this.productos.filter(p =>
      (p.nombre || '').toLowerCase().includes(t) ||
      (p.codigo || '').toLowerCase().includes(t) ||
      (p.idProducto !== undefined && p.idProducto.toString().includes(t))
    );
  }

  // ======================
  // GUARDAR VENTA (crear). Si quieres que el backend autogenere el id,
  // cambia la lógica; aquí generamos id localmente para evitar 409.
  // ======================
  guardarVenta() {
    // Validaciones mínimas
    if (!this.ventaSeleccionada.idCliente) { alert("Selecciona un cliente"); return; }
    if (!this.ventaSeleccionada.productoId) { alert("Selecciona un producto"); return; }
    if (!this.ventaSeleccionada.cantidad || this.ventaSeleccionada.cantidad <= 0) { alert("Cantidad inválida"); return; }
    if (!this.ventaSeleccionada.precioUnitario || this.ventaSeleccionada.precioUnitario <= 0) { alert("Precio unitario inválido"); return; }
    if (!this.ventaSeleccionada.fechaVenta) { alert("Selecciona una fecha"); return; }
    if (!this.ventaSeleccionada.sucursal) { alert("Ingresa sucursal"); return; }

    // Formatear fecha YYYY-MM-DD por si viene en otro formato
    const fecha = new Date(this.ventaSeleccionada.fechaVenta as string);
    const fechaFormateada = fecha.toISOString().split('T')[0];

    // Generar un id único localmente (maxId + 1) para evitar 409 si el backend exige id no nulo
    const maxId = this.ventas.length ? Math.max(...this.ventas.map(v => v.idVenta)) : 0;
    const nuevoId = maxId + 1;

    const payload: Venta = {
      idVenta: nuevoId,
      idCliente: this.ventaSeleccionada.idCliente as number,
      productoId: this.ventaSeleccionada.productoId as number,
      productoNombre: this.ventaSeleccionada.productoNombre || '',
      cantidad: this.ventaSeleccionada.cantidad as number,
      precioUnitario: this.ventaSeleccionada.precioUnitario as number,
      fechaVenta: fechaFormateada,
      sucursal: this.ventaSeleccionada.sucursal || ''
    };

    console.log("📤 Enviando venta al backend:", payload);

    this.ventasService.crear(payload).subscribe({
      next: res => {
        console.log("✅ Venta creada:", res);
        // refrescar lista
        this.cargarVentas();
        this.limpiarSeleccion();
      },
      error: err => {
        console.error("🔴 Error al crear venta:", err);
        // Si tu backend devuelve 409 revisa que el id no exista; en ese caso
        // puedes cambiar la estrategia de generación de id o delegar al backend.
      }
    });
  }

  // ======================
  // ELIMINAR VENTA
  // ======================
  eliminarVenta(v: Venta) {
    if (!v.idVenta) { alert("Venta sin id"); return; }
    if (!confirm("¿Seguro que deseas eliminar esta venta?")) return;

    this.ventasService.eliminar(v.idVenta).subscribe({
      next: () => {
        console.log("Venta eliminada:", v.idVenta);
        this.cargarVentas();
      },
      error: err => {
        console.error("Error al eliminar:", err);
      }
    });
  }

  // ======================
  // SELECCIONAR CLIENTE
  // ======================
  seleccionarCliente(c: ClienteIn) {
    this.ventaSeleccionada.idCliente = c.idCliente;
    // opcional: también mostrar nombre en productoNombre? no, es para cliente
    this.mostrarModalClientes = false;
  }

  // ======================
  // SELECCIONAR PRODUCTO
  // ======================
  seleccionarProducto(p: Producto) {
    this.ventaSeleccionada.productoId = p.idProducto;
    this.ventaSeleccionada.productoNombre = p.nombre ?? '';
    this.mostrarModalProductos = false;
  }

  // ======================
  // FILTRO DE TABLA
  // ======================
  get ventasFiltradas(): Venta[] {
    const t = this.busqueda.toLowerCase();
    return this.ventas.filter(v =>
      (v.productoNombre || '').toLowerCase().includes(t) ||
      (v.sucursal || '').toLowerCase().includes(t) ||
      v.idVenta?.toString().includes(t)
    );
  }

  limpiarSeleccion() {
    this.ventaSeleccionada = {};
  }

  // para editar - aquí simplemente cargas la venta en el formulario (sin update en backend)
  editarVenta(v: Venta) {
    // clonar
    this.ventaSeleccionada = { ...v };
  }
}
