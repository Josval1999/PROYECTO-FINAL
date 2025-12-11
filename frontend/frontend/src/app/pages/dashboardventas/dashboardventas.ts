import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor, AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VentasService, VentasPorSucursal, VentasPorProducto, VentasPorMes} from '../../services/ventas';
import { NgChartsModule } from 'ng2-charts';
import { ChartData } from 'chart.js';

@Component({
  selector: 'app-dashboardventas',
  standalone: true,
  imports: [CommonModule, FormsModule, NgFor, AsyncPipe, NgChartsModule],
  templateUrl: './dashboardventas.html',
  styleUrls: ['./dashboardventas.css']
})
export class DashboardVentasComponent implements OnInit {

  totalVentas: number = 0;
  ventasSucursal: VentasPorSucursal[] = [];
  ventasProducto: VentasPorProducto[] = [];
  ventasMes: VentasPorMes[] = [];

  anioSeleccionado: number = new Date().getFullYear();

  // Datos para gráficos
  chartVentasMes: ChartData<'bar'> = { labels: [], datasets: [] };
  chartVentasSucursal: ChartData<'pie'> = { labels: [], datasets: [] };
  chartVentasProducto: ChartData<'doughnut'> = { labels: [], datasets: [] };

  constructor(private ventasService: VentasService) {}

  ngOnInit(): void {
    this.cargarTotalVentas();
    this.cargarVentasPorSucursal();
    this.cargarVentasPorProducto();
    this.cargarVentasPorMes(this.anioSeleccionado);
  }

  cargarTotalVentas() {
    this.ventasService.totalVentas().subscribe(total => this.totalVentas = total);
  }

  cargarVentasPorSucursal() {
    this.ventasService.ventasPorSucursal().subscribe(data => {
      this.ventasSucursal = data;
      this.chartVentasSucursal = {
        labels: data.map(v => v.sucursal || 'No asignado'),
        datasets: [{
          data: data.map(v => v.totalVenta || 0),
          backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40']
        }]
      };
    });
  }

  cargarVentasPorProducto() {
    this.ventasService.ventasPorProducto().subscribe(data => {
      this.ventasProducto = data;
      this.chartVentasProducto = {
        labels: data.map(v => v.productoNombre),
        datasets: [{
          data: data.map(v => v.totalVenta),
          backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#8E44AD','#2ECC71']
        }]
      };
    });
  }

  cargarVentasPorMes(anio: number) {
    this.ventasService.ventasPorMes(anio).subscribe(data => {
      this.ventasMes = data;
      this.chartVentasMes = {
        labels: data.map(v => `Mes ${v.mes}`),
        datasets: [{
          label: 'Ventas por Mes',
          data: data.map(v => v.totalVenta),
          backgroundColor: '#36A2EB',
          borderColor: '#1E3A8A',
          borderWidth: 1
        }]
      };
    });
  }


  cambiarAnio(event: any) {
    this.anioSeleccionado = event.target.value;
    this.cargarVentasPorMes(this.anioSeleccionado);
  }
}
