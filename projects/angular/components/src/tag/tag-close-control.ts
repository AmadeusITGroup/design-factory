import { booleanAttribute, Component, input, output } from '@angular/core';
import { DfIcon, ɵxmark } from '@design-factory/angular/icon';

/**
 * Internal pointer-only close control shared by the tag components.
 */
@Component({
  // Keyboard interaction and focus belong to the tag container.
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'span[dfTagCloseControl]',
  imports: [DfIcon],
  template: `<df-icon class="df-tag-close-icon" [icon]="xmarkIcon" />`,
  host: {
    class: 'df-tag-close',
    'aria-hidden': 'true',
    '(click)': 'onClick($event)'
  }
})
export class DfTagCloseControl {
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly closeRequested = output<void>();

  protected readonly xmarkIcon = ɵxmark;

  protected onClick(event: MouseEvent): void {
    event.stopPropagation();
    if (!this.disabled()) {
      this.closeRequested.emit();
    }
  }
}
