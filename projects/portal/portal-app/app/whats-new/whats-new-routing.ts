import { Routes } from '@angular/router';
import DfDemoPageComponent from '../shared/demoPage/demoPage.component';

export const routes: Routes = [
  {
    path: 'whats-new',
    redirectTo: 'whats-new/release-notes',
    pathMatch: 'full'
  },
  {
    path: 'whats-new',
    component: DfDemoPageComponent,
    loadChildren: () => import('./model/whats-new.list.route')
  }
];
