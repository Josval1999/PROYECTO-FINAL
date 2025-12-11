import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },

  {
    path: 'dashboardclientes',
    loadComponent: () => import('./pages/dashboardclient/dashboardclient').then(c => c.DashboardClientComponent)
  },
  {
    path: 'dashboardventas',
    loadComponent: () => import('./pages/dashboardventas/dashboardventas').then(c => c.DashboardVentasComponent)
  },
  {
    path: 'clientes',
    loadComponent: () => import('./pages/clientes/clientes').then(c => c.ClientesComponent)
  },
  {
    path: 'productos',
    loadComponent: () => import('./pages/productos/productos').then(c => c.ProductosComponent)
  },
  {
    path: 'ventas',
    loadComponent: () => import('./pages/ventas/ventas').then(c => c.VentasComponent)
  }
];
