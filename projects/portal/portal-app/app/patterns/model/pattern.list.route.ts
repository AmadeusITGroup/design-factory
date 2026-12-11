import type { Routes } from '@angular/router';
import { LayoutComponent } from '@design-factory/df-portal-common';
import patternRoutes from '../../../pages.gen/patterns';

const ROUTES: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: patternRoutes,
    data: { showSiblingTabs: true }
  }
];
export default ROUTES;
