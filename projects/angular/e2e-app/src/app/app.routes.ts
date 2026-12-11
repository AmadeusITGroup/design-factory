import { Routes } from '@angular/router';
import generatedRoutes from './app.routes.generated';

const routedTabsets = new Set([
  'tabset/nav',
  'tabset/nav-outlet',
  'tabset/nav-interactions',
  'tabset/nav-closable-interactions'
]);

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./home/home.component')
  },
  ...generatedRoutes.map((route) =>
    routedTabsets.has(route.path)
      ? {
          ...route,
          loadChildren: () => import('./routes/tabset/routing/content.routes')
        }
      : route
  )
];
