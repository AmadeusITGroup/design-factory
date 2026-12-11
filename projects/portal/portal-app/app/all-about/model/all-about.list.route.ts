import type { Routes } from '@angular/router';
import { LayoutComponent } from '@design-factory/df-portal-common';
import mdAllAboutRoutes from '../../../pages.gen/all-about';

const ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'about-us' },

  {
    path: '',
    component: LayoutComponent,
    children: mdAllAboutRoutes
  }
];
export default ROUTES;
