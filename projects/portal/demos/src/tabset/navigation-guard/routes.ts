import { Component } from '@angular/core';
import type { CanDeactivateFn, Routes } from '@angular/router';
import { GuardedNotes } from './tabset-navigation-notes';

@Component({ selector: 'df-demo-tabset-navigation-guard-summary', template: `Record summary.` })
export class Summary {}

const canLeaveNotes: CanDeactivateFn<GuardedNotes> = (component) => component.canLeave();

export const childRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'details' },
  { path: 'summary', component: Summary },
  { path: 'details', component: GuardedNotes, canDeactivate: [canLeaveNotes] }
];
