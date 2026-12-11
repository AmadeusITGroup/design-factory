import { Routes } from '@angular/router';
import DfDemoPageComponent from '../shared/demoPage/demoPage.component';
import ROUTES from '../all-about/model/all-about.list.route';

export const routes: Routes = [
  {
    path: 'all-about',
    component: DfDemoPageComponent,
    children: ROUTES
  }
];
