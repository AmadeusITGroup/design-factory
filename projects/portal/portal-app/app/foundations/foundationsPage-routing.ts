import { Routes } from '@angular/router';
import DfDemoPageComponent from '../shared/demoPage/demoPage.component';
import ROUTES from './model/components.list.route';

export const routes: Routes = [
  {
    path: 'foundations',
    component: DfDemoPageComponent,
    children: ROUTES
  }
];
