import { Component } from '@angular/core';
import type { Routes } from '@angular/router';

@Component({
  selector: 'df-demo-tabset-navigation-panel-summary',
  template: `Record summary, rendered below the banner.`
})
export class Summary {}

@Component({
  selector: 'df-demo-tabset-navigation-panel-details',
  template: `Record details, rendered below the banner.`
})
export class Details {}

export const childRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'details' },
  { path: 'summary', component: Summary },
  { path: 'details', component: Details }
];
