import type { Routes } from '@angular/router';
import { LayoutComponent } from '@design-factory/df-portal-common';
import a2uiRoutes from '../../../pages.gen/a2ui';

const priority = a2uiRoutes.filter((r) => r.path === 'overview' || r.path === 'catalog');
const rest = a2uiRoutes.filter((r) => r.path !== 'overview' && r.path !== 'catalog');

const ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'overview' },
  {
    path: '',
    component: LayoutComponent,
    children: [...priority, ...rest]
  }
];
export default ROUTES;
