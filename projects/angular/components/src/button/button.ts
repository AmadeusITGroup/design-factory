/* eslint-disable @angular-eslint/component-selector */
import { Component } from '@angular/core';
import { ɵDfButtonHost } from './button-host';
import { ɵDfButtonVisual, ɵuseDfButtonStyles } from './button-visual';
import { ɵDfIconHost, ɵuseDfIconStyles } from '@design-factory/angular/icon';
export type { DfButtonAppearance, DfButtonSize, DfButtonVariant } from './button.types';

/**
 * Design Factory button directive for native `<button>` and `<a>` elements.
 *
 * @since 22.0
 */
@Component({
  selector: 'button[dfButton], a[dfButton]',
  hostDirectives: [
    {
      directive: ɵDfButtonVisual,
      inputs: ['variant', 'appearance', 'size', 'transparent', 'mirror']
    },
    {
      directive: ɵDfButtonHost,
      inputs: ['type', 'disabled', 'tabindex']
    }
  ],
  template: `<ng-content />`
})
export class DfButton {
  constructor() {
    ɵuseDfButtonStyles();
  }
}

/**
 * Design Factory icon-only button directive for native `<button>` and `<a>` elements.
 *
 * Provide an accessible name with `aria-label` or `aria-labelledby`.
 * Provide the icon with classes on the host element.
 *
 * @since 22.0
 */
@Component({
  selector: 'button[dfIconButton], a[dfIconButton]',
  host: {
    class: 'df-btn-icononly'
  },
  hostDirectives: [
    {
      directive: ɵDfButtonVisual,
      inputs: ['variant', 'appearance', 'size', 'transparent', 'mirror']
    },
    {
      directive: ɵDfButtonHost,
      inputs: ['type', 'disabled', 'tabindex']
    },
    {
      directive: ɵDfIconHost,
      inputs: ['icon']
    }
  ],
  template: ''
})
export class DfIconButton {
  constructor() {
    ɵuseDfButtonStyles();
    ɵuseDfIconStyles();
  }
}
