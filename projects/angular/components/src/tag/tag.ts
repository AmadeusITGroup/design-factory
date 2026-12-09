import {
  booleanAttribute,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  numberAttribute,
  output,
  Renderer2,
  viewChild,
  ViewEncapsulation
} from '@angular/core';
import { suppressInitialTransition, useComponentStyles } from '@design-factory/angular/internals';
import { DfTagCloseControl } from './tag-close-control';
import { ɵDfTagVisual } from './tag-visual';

/**
 * Shared styles for the tag component.
 *
 * @internal
 */
@Component({
  selector: 'df-tag-styles',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/tag';",
  template: ''
})
class DfTagStyles {}

/**
 * Hook to apply the shared tag styles to a component.
 *
 * @internal
 */
function useDfTagStyles(): void {
  useComponentStyles(DfTagStyles);
}

const isCloseKey = (event: KeyboardEvent): boolean => event.key === 'Delete' || event.key === 'Backspace';

/**
 * Passive label with a pointer-only close control.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-tag',
  imports: [DfTagCloseControl],
  hostDirectives: [
    {
      directive: ɵDfTagVisual,
      inputs: ['type', 'size', 'appearance']
    }
  ],
  host: {
    class: 'df-tag',
    role: 'group',
    '[class.df-tag-passive]': '!closable()',
    '[attr.aria-keyshortcuts]': "closable() ? 'Delete Backspace' : null",
    '[attr.tabindex]': 'disabled() || !closable() ? null : tabindex()',
    '[attr.aria-label]': 'ariaLabel()',
    '[attr.aria-disabled]': 'disabled() || null',
    '(keydown)': 'onKeydown($event)',
    '(focusin)': 'onFocusin($event)'
  },
  template: `
    <span class="df-tag-label"><ng-content /></span>
    @if (closable()) {
      <span dfTagCloseControl [disabled]="disabled()" (closeRequested)="onCloseRequested()"></span>
    }
  `
})
export class DfTag {
  /**
   * Whether the tag is disabled (not focusable, close control inactive).
   *
   * @defaultValue `false`
   */
  readonly disabled = input(false, { transform: booleanAttribute });

  /**
   * Whether the tag can be removed. When `false`, the tag is a passive label: it has no close control,
   * no `Delete`/`Backspace` shortcuts and is not in the tab order.
   *
   * @since 23.0
   * @defaultValue `true`
   */
  readonly closable = input(true, { transform: booleanAttribute });

  /**
   * Tab order of the enabled tag. Use `-1` to exclude it from sequential keyboard navigation.
   *
   * @since 23.0
   * @defaultValue `0`
   */
  readonly tabindex = input(0, { transform: numberAttribute });

  /**
   * Accessible name of the tag, announced by screen readers when it receives focus.
   * It should describe the available keyboard actions (for example "Warning. Press Delete to remove").
   */
  readonly ariaLabel = input.required<string>({ alias: 'aria-label' });

  /**
   * Emitted when the close control is activated or when `Delete`/`Backspace` is pressed on the focused tag.
   */
  readonly closeRequested = output<void>();

  private readonly hostElement = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /**
   * Focuses the tag unless it is disabled.
   */
  focus(options?: FocusOptions): void {
    if (!this.disabled()) {
      this.hostElement.focus(options);
    }
  }

  protected onCloseRequested(): void {
    this.focus();
    this.closeRequested.emit();
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (this.closable() && !this.disabled() && event.target === this.hostElement && isCloseKey(event)) {
      event.preventDefault();
      this.closeRequested.emit();
    }
  }

  protected onFocusin(event: FocusEvent): void {
    if (event.target !== this.hostElement) {
      this.hostElement.focus();
    }
  }

  constructor() {
    suppressInitialTransition();
    useDfTagStyles();
  }
}

/**
 * Clickable tag button.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-tag-button',
  hostDirectives: [
    {
      directive: ɵDfTagVisual,
      inputs: ['type', 'size', 'appearance']
    }
  ],
  host: {
    class: 'df-tag-button',
    role: 'button',
    '[attr.tabindex]': 'disabled() ? null : 0',
    '[attr.aria-label]': 'ariaLabel()',
    '[attr.aria-disabled]': 'disabled() || null',
    '(keydown)': 'onKeydown($event)',
    '(focusin)': 'onFocusin($event)'
  },
  template: `
    <span class="df-tag-action" aria-hidden="true" #actionElement>
      <ng-content />
    </span>
  `
})
export class DfTagButton {
  /**
   * Whether the primary action is disabled.
   *
   * @defaultValue `false`
   */
  readonly disabled = input(false, { transform: booleanAttribute });

  /**
   * Accessible name of the tag button, announced by screen readers when it receives focus.
   * It should describe the available keyboard action (for example "Success. Press Enter to select").
   */
  readonly ariaLabel = input.required<string>({ alias: 'aria-label' });

  private readonly actionElement = viewChild.required<ElementRef<HTMLElement>>('actionElement');

  private readonly hostElement = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    suppressInitialTransition();
    const unlisten = inject(Renderer2).listen(
      this.hostElement,
      'click',
      (event: MouseEvent) => {
        if (this.disabled() || event.target === this.hostElement) {
          event.stopImmediatePropagation();
        } else {
          this.focus();
        }
      },
      { capture: true }
    );
    inject(DestroyRef).onDestroy(unlisten);
    useDfTagStyles();
  }

  /**
   * Focuses the tag button unless it is disabled.
   */
  focus(options?: FocusOptions): void {
    if (!this.disabled()) {
      this.hostElement.focus(options);
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (this.disabled() || event.target !== this.hostElement) {
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.actionElement().nativeElement.click();
    }
  }

  protected onFocusin(event: FocusEvent): void {
    if (event.target !== this.hostElement) {
      this.hostElement.focus();
    }
  }
}
