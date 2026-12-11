import { Component } from '@angular/core';
import { type Routes } from '@angular/router';
import { Details } from './tabset-navigation-nested';

@Component({
  selector: 'df-demo-tabset-navigation-matching-summary',
  template: `Select Details, then the nested Activity tab.`
})
export class Summary {}

@Component({
  selector: 'df-demo-tabset-navigation-matching-notes',
  template: `<p id="note">Record notes. Query parameters and the fragment do not change the selected tabs.</p>`
})
export class Notes {}

@Component({
  selector: 'df-demo-tabset-navigation-matching-activity',
  template: `Record activity. Details stays selected in the parent tabset.`
})
export class Activity {}

export const childRoutes: Routes = [
  { path: '', pathMatch: 'full', component: Summary },
  {
    path: 'details',
    component: Details,
    children: [
      { path: '', pathMatch: 'full', component: Notes },
      { path: 'activity', component: Activity }
    ]
  }
];
