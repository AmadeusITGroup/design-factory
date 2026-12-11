import { Component } from '@angular/core';
import type { Routes } from '@angular/router';

@Component({
  template: `Home Page`
})
export class Home {}

@Component({
  template: `Features Page`
})
export class Features {}

@Component({
  template: `Policy Page`
})
export class Policy {}

@Component({
  template: `Help Page`
})
export class Help {}

@Component({
  template: `Blog Page`
})
export class Blog {}

export const childRoutes: Routes = [
  { path: '', component: Home },
  { path: 'features', component: Features },
  { path: 'policy', component: Policy },
  { path: 'help', component: Help },
  { path: 'blog', component: Blog }
];
