import type { Routes } from '@angular/router';
import mdContributeRoutes from '../../../pages.gen/get-started';
import { LayoutComponent } from '@design-factory/df-portal-common';

const ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'design' },

  {
    path: '',
    component: LayoutComponent,
    children: mdContributeRoutes
  }
];
export default ROUTES;
