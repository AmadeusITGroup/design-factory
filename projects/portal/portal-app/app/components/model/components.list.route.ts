import { type Routes } from '@angular/router';
import { LayoutComponent } from '@design-factory/df-portal-common';
import componentRoutes from '../../../pages.gen/components';
import { isDevMode } from '@angular/core';

const ROUTES: Routes = [
  {
    path: '',
    component: LayoutComponent,
    data: {
      showSiblingTabs: true
    },
    // TODO remove the filter after release v23
    children: componentRoutes.filter((route) => isDevMode() || !route.path.includes('-deprecated'))
  }
];
export default ROUTES;
