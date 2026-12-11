/* eslint-disable @angular-eslint/component-selector */
import { Component } from '@angular/core';
import { ɵDfButtonHost, ɵuseDfButtonStyles } from '@design-factory/angular/button';
import { suppressInitialTransition } from '@design-factory/angular/internals';

/**
 * Action button rendered in the actions area of a `df-toast`.
 *
 * It applies the toast action style (a small, transparent, primary text button) and places the button
 * next to the close button.
 *
 * @example
 * ```html
 * <df-toast type="info">
 *   Item deleted
 *   <button dfToastAction (click)="undo()"><df-icon class="fa-light fa-undo" />Undo</button>
 * </df-toast>
 * ```
 *
 * @since 22.1
 */
@Component({
  selector: 'button[dfToastAction]',
  hostDirectives: [
    {
      directive: ɵDfButtonHost,
      inputs: ['type', 'disabled']
    }
  ],
  host: {
    class: 'df-btn df-btn-primary df-btn-text df-btn-transparent df-btn-sm df-toast-action'
  },
  template: '<ng-content />'
})
export class DfToastAction {
  constructor() {
    suppressInitialTransition();
    ɵuseDfButtonStyles();
  }
}
