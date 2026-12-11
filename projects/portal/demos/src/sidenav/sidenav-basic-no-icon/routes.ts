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

@Component({
  template: `Link 2 Page`
})
export class Link2 {}

@Component({
  template: `Link 3 Page`
})
export class Link3 {}

@Component({
  template: `Link 4 Page`
})
export class Link4 {}

@Component({
  template: `Link 5 Page`
})
export class Link5 {}

@Component({
  template: `Link 6 Page`
})
export class Link6 {}

@Component({
  template: `Link 7 Page`
})
export class Link7 {}

@Component({
  template: `Link 8 Page`
})
export class Link8 {}

@Component({
  template: `Link 9 Page`
})
export class Link9 {}

@Component({
  template: `Link 10 Page`
})
export class Link10 {}

export const childRoutes: Routes = [
  { path: '', component: Home },
  { path: 'item-1/sub-link-1', component: SubLink1 },
  { path: 'item-1/sub-item-1/sub-sub-link-1', component: SubSubLink1 },
  { path: 'item-2/sub-link-2', component: SubLink2 },
  { path: 'item-2/sub-item-2/sub-sub-link-2', component: SubSubLink2 },
  { path: 'link-1', component: Link1 },
  { path: 'link-2', component: Link2 },
  { path: 'link-3', component: Link3 },
  { path: 'link-4', component: Link4 },
  { path: 'link-5', component: Link5 },
  { path: 'link-6', component: Link6 },
  { path: 'link-7', component: Link7 },
  { path: 'link-8', component: Link8 },
  { path: 'link-9', component: Link9 },
  { path: 'link-10', component: Link10 }
];
