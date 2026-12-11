import { Component } from '@angular/core';
import type { Routes } from '@angular/router';

@Component({
  template: `Home Page`
})
export class Home {}

@Component({
  template: `First Feature Page`
})
export class FirstFeature {}

@Component({
  template: `Second Feature Page`
})
export class SecondFeature {}

@Component({
  template: `Pricing Page`
})
export class Pricing {}

@Component({
  template: `Policy Page`
})
export class Policy {}

@Component({
  template: `Help Page`
})
export class Help {}

@Component({
  template: `Blog End of Chinese New Year`
})
export class BlogChineseNewYear {}

@Component({
  template: `Blog Restrospective of 2025`
})
export class BlogRetrospective {}

export const childRoutes: Routes = [
  { path: '', component: Home },
  {
    path: 'features',
    children: [
      { path: 'first', component: FirstFeature },
      { path: 'second', component: SecondFeature },
      { path: '', redirectTo: 'first', pathMatch: 'full' }
    ]
  },
  { path: 'pricing', component: Pricing },
  { path: 'policy', component: Policy },
  { path: 'help', component: Help },
  {
    path: 'blog',
    children: [
      { path: '2026-02-26', component: BlogChineseNewYear },
      { path: '2026-01-01', component: BlogRetrospective },
      { path: '', redirectTo: '2026-02-26', pathMatch: 'full' }
    ]
  }
];
