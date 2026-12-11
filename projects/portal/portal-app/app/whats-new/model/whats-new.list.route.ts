import type { Routes } from '@angular/router';
import { LayoutComponent } from '@design-factory/df-portal-common';
import releaseNotesRoutes from '../../../pages.gen/whats-new';

const ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'release-notes' },
  {
    path: '',
    component: LayoutComponent,
    children: releaseNotesRoutes
  }
];
export default ROUTES;
