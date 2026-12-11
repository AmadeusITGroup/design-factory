/* eslint-disable @angular-eslint/component-selector */
import { Component, input, output } from '@angular/core';
import { DfIcon, ɵxmark } from '@design-factory/angular/icon';

/**
 * Close control inside a tab; keyboard closing stays on the tab trigger.
 *
 * @internal
 */
@Component({
  selector: 'span[dfTabClose]',
  imports: [DfIcon],
  host: {
    class: 'df-tabset-close df-btn df-btn-sm df-btn-text df-btn-neutral df-btn-icononly df-btn-transparent',
    'aria-hidden': 'true',
    '[attr.aria-disabled]': 'disabled() || null',
    '(mousedown)': '$event.preventDefault()',
    '(click)': 'requestClose($event)',
    '(auxclick)': '$event.preventDefault()'
  },
  template: `<df-icon [icon]="closeIcon" />`
})
export class DfTabClose {
  readonly disabled = input(false);
  readonly closeRequested = output<void>();

  protected readonly closeIcon = ɵxmark;

  protected requestClose(event: MouseEvent): void {
    event.preventDefault();
    event.stopPropagation();
    if (!this.disabled()) {
      this.closeRequested.emit();
    }
  }
}
