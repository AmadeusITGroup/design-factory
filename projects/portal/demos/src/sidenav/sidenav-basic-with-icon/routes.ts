import { Component } from '@angular/core';
import type { Routes } from '@angular/router';

@Component({
  template: `Home Page`
})
export class Home {}

@Component({
  template: `Sub Link 1 Page`
})
export class SubLink1 {}

@Component({
  template: `Sub Sub Link 1 Page`
})
export class SubSubLink1 {}

@Component({
  template: `Sub Link 2 Page`
})
export class SubLink2 {}

@Component({
  template: `Sub Sub Link 2 Page`
})
export class SubSubLink2 {}

@Component({
  template: `Link 1 Page`
})
export class Link1 {}

export const childRoutes: Routes = [
  { path: '', component: Home },
  { path: 'item-1/sub-link-1', component: SubLink1 },
  { path: 'item-1/sub-item-1/sub-sub-link-1', component: SubSubLink1 },
  { path: 'item-2/sub-link-2', component: SubLink2 },
  { path: 'item-2/sub-item-2/sub-sub-link-2', component: SubSubLink2 },
  { path: 'link-1', component: Link1 }
];
