import { Routes } from '@angular/router';
import { APP_ROUTE_PATHS } from './route-paths';
import { DashboardLayout } from '../../layouts/sistema/dashboard-layout/dashboard-layout';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: APP_ROUTE_PATHS.dashboard,
    component: DashboardLayout,
    children: [
      {
        path: '',
        loadComponent: () => import('../../features/dashboard/main/pages/dashboard-page/dashboard-page').then((module) => module.DashboardPage),
      }
    ]
  }
];