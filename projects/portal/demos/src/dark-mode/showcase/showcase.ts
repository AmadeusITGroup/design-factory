import { Component, DOCUMENT, effect, inject, signal } from '@angular/core';
import { MyAppHelloComponent } from './myapp-hello';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-dark-mode-showcase',
  templateUrl: './showcase.html',
  imports: [MyAppHelloComponent, DfButton, DfSeparator, DfToggle]
})
export class DfDemoDarkModeShowcase {
  readonly darkMode = signal(false);

  constructor() {
    const document = inject(DOCUMENT);
    effect(() => {
      document.documentElement.setAttribute('data-df-theme', this.darkMode() ? 'dark' : 'light');
    });
  }
}
