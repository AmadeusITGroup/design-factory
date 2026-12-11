import { Component } from '@angular/core';
import { DfAlert } from '@design-factory/angular/alert';

@Component({
  selector: 'app-alert-basic',
  imports: [DfAlert],
  styles: `
    df-alert {
      margin-bottom: var(--df-spacing-5);
    }
  `,
  template: `
    @if (!closed) {
      <df-alert dismissible (closed)="closed = true">Alert basic</df-alert>
    }
  `
})
export class AlertBasic {
  closed = false;
}
