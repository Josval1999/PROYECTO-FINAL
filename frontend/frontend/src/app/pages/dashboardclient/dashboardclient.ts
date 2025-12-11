import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClienteService, ClienteIn } from '../../services/cliente';
import { ChartType, ChartConfiguration } from 'chart.js';
import { FormsModule } from '@angular/forms';
import { NgChartsModule } from 'ng2-charts';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NgChartsModule, FormsModule],
  templateUrl: './dashboardclient.html',
  styleUrls: ['./dashboardclient.css']
})
export class DashboardClientComponent implements OnInit {

  // === KPIs ===
  totalClientes = 0;
  promedioEdad = 0;

  // Fecha dinámica para clientes recientes
  fechaSeleccionada: string = new Date().toISOString().split("T")[0];

  // Datos base
  allClients: ClienteIn[] = [];
  clientesRecientes: ClienteIn[] = [];
  clientesBuscados: ClienteIn[] = [];
 mostrarModal: boolean = false;
  clienteModal: any = null; // cliente a agregar o editar
  // Estados para modales
  modalCrear = false;
  modalEditar = false;

  // Para crear / editar
  nuevoCliente: ClienteIn = {
    idCliente: 0, nombre: "", ciudad: "", edad: 0, genero: "", fechaRegistro: ""
  };
  editarClienteData: ClienteIn | null = null;

  // === Charts ===
  ciudadChart: ChartConfiguration['data'] = { labels: [], datasets: [{ data: [], label: 'Clientes por ciudad' }] };
  generoChart: ChartConfiguration['data'] = { labels: [], datasets: [{ data: [], label: 'Género' }] };
  edadRangosChart: ChartConfiguration['data'] = { labels: [], datasets: [{ data: [], label: 'Clientes' }] };
  mensualChart: ChartConfiguration['data'] = { labels: [], datasets: [{ data: [], label: 'Registros por mes' }] };
  diaSemanaChart: ChartConfiguration['data'] = { labels: [], datasets: [{ data: [], label: 'Registros' }] };
  top5Chart: ChartConfiguration['data'] = { labels: [], datasets: [{ data: [], label: 'Top 5' }] };
  avgEdadCiudadChart: ChartConfiguration['data'] = { labels: [], datasets: [{ data: [], label: 'Edad Promedio' }] };
  generoPorMesChart: ChartConfiguration['data'] = { labels: [], datasets: [{ data: [], label: 'M' }, { data: [], label: 'F' }] };
  recientesVsAntiguosChart: ChartConfiguration['data'] = { labels: ['Recientes', 'Antiguos'], datasets: [{ data: [], label: 'Clientes' }] };
  donutCiudadChart: ChartConfiguration['data'] = { labels: [], datasets: [{ data: [], label: 'Participación' }] };
  mixtoCiudadEdadChart: ChartConfiguration['data'] = {
    labels: [], datasets: [
      { data: [], label: 'Clientes' },
      { data: [], label: 'Edad Promedio', type: 'line' as any }
    ]
  };
  crecimientoProyChart: ChartConfiguration['data'] = { labels: [], datasets: [{ data: [], label: 'Acumulado' }] };

  barType: ChartType = 'bar';
  lineType: ChartType = 'line';
  pieType: ChartType = 'pie';
  doughnutType: ChartType = 'doughnut';

  totalsByCity: { ciudad: string, total: number }[] = [];
  totalsByGender: { genero: string, total: number }[] = [];
  topYoung: ClienteIn[] = [];
  topOld: ClienteIn[] = [];

  loading = false;

  constructor(private clienteService: ClienteService) { }

  ngOnInit(): void {
    this.refreshAll();
  }

  // ============================
  //    REFRESCAR TODO
  // ============================
  refreshAll() {
    this.loading = true;

    this.clienteService.listar().subscribe(clients => {

      this.allClients = clients.map(c => ({ ...c }));
      this.totalClientes = this.allClients.length;
      this.promedioEdad = this.calcPromedioEdad(this.allClients);

      // Construcción de gráficas
      this.buildEdadRangos(this.allClients);
      this.buildMensual(this.allClients);
      this.buildDiaSemana(this.allClients);
      this.buildTop5(this.allClients);
      this.buildAvgEdadPorCiudad(this.allClients);
      this.buildGeneroPorMes(this.allClients);
      this.buildTopYoungOld(this.allClients);
      this.buildDonutCiudad(this.allClients);

      this.cargarRecientes();

      // === CORRECCIÓN: cargar *por ciudad* antes de usar datos ===
      this.clienteService.listarPorCiudad().subscribe(cityData => {

        this.totalsByCity = cityData
          .map(x => ({ ciudad: x.ciudad, total: x.total }))
          .sort((a, b) => b.total - a.total);

        this.ciudadChart.labels = this.totalsByCity.map(x => x.ciudad);
        this.ciudadChart.datasets[0].data = this.totalsByCity.map(x => x.total);

        // Mixto
        this.mixtoCiudadEdadChart.labels = this.avgEdadCiudadChart.labels;
        this.mixtoCiudadEdadChart.datasets = [
          { data: this.totalsByCity.map(t => t.total), label: 'Clientes' },
          { data: this.avgEdadCiudadChart.datasets[0].data as number[], label: 'Edad Promedio', type: 'line' }
        ];

        this.loading = false;

      });

      this.clienteService.listarPorGenero().subscribe(g => {
        this.totalsByGender = g.map(x => ({ genero: x.genero, total: x.total }));
        this.generoChart.labels = this.totalsByGender.map(x => x.genero);
        this.generoChart.datasets[0].data = this.totalsByGender.map(x => x.total);
      });

    });
  }

  // ============================
  //        FUNCIONES CHARTS
  // ============================

  private calcPromedioEdad(list: ClienteIn[]): number {
    if (!list.length) return 0;
    const s = list.reduce((sum, c) => sum + Number(c.edad || 0), 0);
    return Math.round((s / list.length) * 10) / 10;
  }
cargarEdicion(c: ClienteIn) {
  // Clonar el objeto recibido para no modificar la tabla directamente
  this.editarClienteData = { ...c };

  // 🟩 Abrir el modal de edición (si estás usando un modal manual con CSS)
  const modal = document.getElementById("modal-editar");
  if (modal) modal.style.display = "block";
}

  private buildEdadRangos(list: ClienteIn[]) {
    const b = { '0-17': 0, '18-30': 0, '31-45': 0, '46-60': 0, '60+': 0 };
    list.forEach(c => {
      const e = Number(c.edad);
      if (e <= 17) b['0-17']++;
      else if (e <= 30) b['18-30']++;
      else if (e <= 45) b['31-45']++;
      else if (e <= 60) b['46-60']++;
      else b['60+']++;
    });
    this.edadRangosChart.labels = Object.keys(b);
    this.edadRangosChart.datasets[0].data = Object.values(b);
  }

  private buildMensual(list: ClienteIn[]) {
    const months = new Array(12).fill(0);
    list.forEach(c => {
      if (!c.fechaRegistro) return;
      const d = new Date(c.fechaRegistro);
      if (!isNaN(d.getTime())) months[d.getMonth()]++;
    });
    const labels = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    this.mensualChart.labels = labels;
    this.mensualChart.datasets[0].data = months;

    // Proyección
    const acumulado = months.reduce((acc: number[], v, i) => {
      acc[i] = (acc[i - 1] || 0) + v;
      return acc;
    }, []);
    this.crecimientoProyChart.labels = labels;
    this.crecimientoProyChart.datasets[0].data = acumulado;
  }

  private buildDiaSemana(list: ClienteIn[]) {
    const days = new Array(7).fill(0);
    list.forEach(c => {
      const d = new Date(c.fechaRegistro);
      if (!isNaN(d.getTime())) days[d.getDay()]++;
    });

    this.diaSemanaChart.labels = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    this.diaSemanaChart.datasets[0].data = days;
  }

  private buildTop5(list: ClienteIn[]) {
    const map = new Map<string, number>();
    list.forEach(c => {
      const city = c.ciudad || 'Sin ciudad';
      map.set(city, (map.get(city) || 0) + 1);
    });

    const sorted = [...map.entries()]
      .map(([ciudad, total]) => ({ ciudad, total }))
      .sort((a, b) => b.total - a.total);

    const top = sorted.slice(0, 5);

    this.top5Chart.labels = top.map(x => x.ciudad);
    this.top5Chart.datasets[0].data = top.map(x => x.total);
  }

  private buildAvgEdadPorCiudad(list: ClienteIn[]) {
    const map = new Map<string, { sum: number, count: number }>();
    list.forEach(c => {
      const city = c.ciudad || 'Sin ciudad';
      const edad = Number(c.edad) || 0;

      if (!map.has(city)) map.set(city, { sum: edad, count: 1 });
      else {
        const v = map.get(city)!;
        v.sum += edad;
        v.count++;
      }
    });

    const arr = [...map.entries()].map(([ciudad, v]) => ({
      ciudad,
      avg: Math.round((v.sum / v.count) * 10) / 10
    }));

    arr.sort((a, b) => b.avg - a.avg);

    this.avgEdadCiudadChart.labels = arr.map(x => x.ciudad);
    this.avgEdadCiudadChart.datasets[0].data = arr.map(x => x.avg);
  }

  private buildGeneroPorMes(list: ClienteIn[]) {
    const m = new Array(12).fill(0);
    const f = new Array(12).fill(0);

    list.forEach(c => {
      const d = new Date(c.fechaRegistro);
      if (isNaN(d.getTime())) return;
      const month = d.getMonth();

      if ((c.genero || '').toUpperCase().startsWith('M')) m[month]++;
      else f[month]++;
    });

    this.generoPorMesChart.labels = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
    this.generoPorMesChart.datasets = [
      { data: m, label: 'M' },
      { data: f, label: 'F' }
    ];
  }

  private buildDonutCiudad(list: ClienteIn[]) {
    const map = new Map<string, number>();
    list.forEach(c => {
      const city = c.ciudad || 'Sin ciudad';
      map.set(city, (map.get(city) || 0) + 1);
    });

    const arr = [...map.entries()]
      .map(([ciudad, total]) => ({ ciudad, total }))
      .sort((a, b) => b.total - a.total);

    this.donutCiudadChart.labels = arr.map(x => x.ciudad);
    this.donutCiudadChart.datasets[0].data = arr.map(x => x.total);
  }

  private buildTopYoungOld(list: ClienteIn[]) {
    const sorted = [...list].sort((a, b) => a.edad - b.edad);
    this.topYoung = sorted.slice(0, 5);
    this.topOld = sorted.slice(-5).reverse();
  }

  // ============================
  //       CRUD / BUSCADOR
  // ============================

  cargarRecientes() {
    this.clienteService.listarDesde(this.fechaSeleccionada).subscribe(res => {
      this.clientesRecientes = res;
      const rec = res.length;
      const ant = this.totalClientes - rec;

      this.recientesVsAntiguosChart.datasets[0].data = [rec, ant];
    });
  }

  buscar(q: string) {
    if (!q.trim()) {
      this.clientesBuscados = [];
      return;
    }

    const s = q.toLowerCase();

    this.clientesBuscados = this.allClients.filter(c =>
      c.nombre?.toLowerCase().includes(s) ||
      c.ciudad?.toLowerCase().includes(s) ||
      c.genero?.toLowerCase().includes(s) ||
      String(c.edad).includes(s) ||
      (c.fechaRegistro && c.fechaRegistro.toLowerCase().includes(s))
    );
  }

abrirModal(cliente?: any) {
    if (cliente) {
      this.clienteModal = { ...cliente }; // editar
    } else {
      this.clienteModal = { nombre: '', ciudad: '', edad: null, genero: 'Masculino', fechaRegistro: this.fechaSeleccionada };
    }
    this.mostrarModal = true;
  }

  // Cerrar modal
  cerrarModal() {
    this.mostrarModal = false;
  }

  // Guardar cliente desde modal
  guardarCliente(cliente: any) {
    if (cliente.idCliente) {
      // Editar
      const index = this.clientesRecientes.findIndex(c => c.idCliente === cliente.idCliente);
      if (index > -1) this.clientesRecientes[index] = cliente;
    } else {
      // Agregar
      cliente.idCliente = this.clientesRecientes.length + 1; // ejemplo de id
      this.clientesRecientes.push(cliente);
    }
    this.totalClientes = this.clientesRecientes.length;
  }

  // Editar desde tabla
  editarCliente(cliente: any) {
    this.abrirModal(cliente);
  }

  // Eliminar desde tabla
eliminarCliente(cliente: ClienteIn) {
  if (!confirm(`¿Eliminar cliente ${cliente.nombre}?`)) return;

  // Llamar al servicio para eliminar en backend
  this.clienteService.eliminar(cliente.idCliente).subscribe({
    next: () => {
      // Actualizar lista local después del DELETE exitoso
      this.clientesRecientes = this.clientesRecientes.filter(c => c.idCliente !== cliente.idCliente);
      this.totalClientes = this.clientesRecientes.length;
      alert(`Cliente ${cliente.nombre} eliminado correctamente.`);
    },
    error: (err) => {
      console.error(err);
      alert('Error al eliminar el cliente.');
    }
  });
}




}
