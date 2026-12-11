import { Component } from '@angular/core';
import type { Routes } from '@angular/router';

@Component({ selector: 'df-demo-tabset-navigation-summary', template: `Record summary.` })
export class Summary {}

@Component({ selector: 'df-demo-tabset-navigation-details', template: `Record details.` })
export class Details {}

@Component({ selector: 'df-demo-tabset-navigation-history', template: `Record history.` })
export class History {}

export const childRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'summary' },
  { path: 'summary', component: Summary },
  { path: 'details', component: Details },
  { path: 'history', component: History }
];
