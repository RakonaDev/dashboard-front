import { Routes } from '@angular/router';
import { APP_ROUTE_PATHS } from './route-paths';

export const PUBLIC_ROUTES: Routes = [
  {
    path: APP_ROUTE_PATHS.home,
    loadComponent: () => import('../../pages/claudia/claudia/claudia').then((module) => module.Claudia),
  },
];