import { Component } from '@angular/core';
import { HomeAiComponent } from './ai/home-ai.component';
import { HomeGetStartedComponent } from './get-started/home-get-started.component';
import { HomeHeroComponent } from './hero/home-hero.component';
import { HomeLibraryComponent } from './library/home-library.component';
import { HomeShowcaseComponent } from './showcase/home-showcase.component';
import { HomeStandardsComponent } from './standards/home-standards.component';

@Component({
  selector: 'df-demo-home',
  template: `
    <df-demo-home-hero />
    <df-demo-home-library />
    <df-demo-home-ai />
    <df-demo-home-standards />
    <df-demo-home-showcase />
    <df-demo-home-get-started />
  `,
  styles: `
    /* The page stops growing at the 1440px width of the design and stays centered on wider screens */
    :host {
      display: block;
      width: 100%;
      max-width: 90rem;
      margin-inline: auto;
      color: var(--df-color-primary-soft-default-foreground);
      background-color: var(--df-color-inert-neutral-main-pageBackground);
    }
  `,
  imports: [
    HomeHeroComponent,
    HomeLibraryComponent,
    HomeAiComponent,
    HomeStandardsComponent,
    HomeShowcaseComponent,
    HomeGetStartedComponent
  ]
})
export default class HomeComponent {}
