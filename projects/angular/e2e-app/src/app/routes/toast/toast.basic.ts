import { Component } from '@angular/core';
import { DfToast } from '@design-factory/angular/toast';

@Component({
  selector: 'app-toast-basic',
  imports: [DfToast],
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      gap: var(--df-spacing-5);
      padding: var(--df-spacing-5);
    }
  `,
  template: `
    <df-toast type="success">This is a success toast</df-toast>
    <df-toast type="danger">This is a danger toast</df-toast>
    <df-toast type="info">This is an info toast</df-toast>
    <df-toast type="warning">This is a warning toast</df-toast>
  `
})
export class ToastBasic {}
