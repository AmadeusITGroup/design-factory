import { Routes } from '@angular/router';
import demoRoutes from './demos-routing';
import appRoutes from './app-routing';

export default [
  {
    path: 'demos',
    children: demoRoutes
  },
  {
    path: '',
    children: appRoutes
  }
] satisfies Routes;
