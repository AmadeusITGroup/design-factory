import { Component } from '@angular/core';
import { DfAlert } from '@design-factory/angular/alert';

@Component({
  selector: 'app-alert-sizes',
  imports: [DfAlert],
  styles: `
    df-alert {
      margin-bottom: var(--df-spacing-5);
    }
  `,
  template: `
    <df-alert size="sm" dismissible>Alert</df-alert>
    <df-alert dismissible>Alert</df-alert>
    <df-alert size="lg" dismissible>Alert</df-alert>
  `
})
export class AlertSizes {}
