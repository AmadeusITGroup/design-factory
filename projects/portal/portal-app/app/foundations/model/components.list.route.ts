/**
 * Routes of components.
 */
import { Routes } from '@angular/router';
import { LayoutComponent } from '@design-factory/df-portal-common';
import foundationRoutes from '../../../pages.gen/foundations';

const ROUTES: Routes = [
  {
    path: '',
    component: LayoutComponent,
    data: {
      showSiblingTabs: true
    },
    children: foundationRoutes
  }
];
export default ROUTES;
