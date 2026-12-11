import { Routes } from '@angular/router';
import DfDemoPageComponent from '../shared/demoPage/demoPage.component';
import ROUTES from './model/pattern.list.route';

export const routes: Routes = [
  {
    path: 'patterns',
    component: DfDemoPageComponent,
    children: ROUTES
  }
];
