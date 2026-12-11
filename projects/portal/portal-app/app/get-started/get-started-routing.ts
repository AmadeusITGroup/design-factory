import { Routes } from '@angular/router';
import DfDemoPageComponent from '../shared/demoPage/demoPage.component';
import ROUTES from './model/get-started.list.route';

export const routes: Routes = [
  {
    path: 'get-started',
    component: DfDemoPageComponent,
    children: ROUTES
  }
];
