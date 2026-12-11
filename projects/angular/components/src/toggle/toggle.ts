import {
  booleanAttribute,
  Component,
  computed,
  ElementRef,
  input,
  model,
  output,
  viewChild,
  ViewEncapsulation
} from '@angular/core';
import type { FormCheckboxControl } from '@angular/forms/signals';
import { suppressInitialTransition } from '@design-factory/angular/internals';
import { generateId } from '@design-factory/core/utils/id';
import { DfFormFieldControl, DfSizeableFormFieldControl } from '@design-factory/angular/form-field';

/**
 * Toggle is a switch component to turn an option on or off. Projected content renders next to the
 * switch and is typically the on/off state text. Clicking that content toggles the switch.
 *
 * Usable with Angular signal forms (`[formField]`) or with reactive / template-driven forms
 * (`[formControl]`, `formControlName`, `[(ngModel)]`) - never both on the same element.
 *
 * The projected content is exposed as `aria-describedby`, providing additional context (e.g. the current state) without
 * being part of the accessible name.
 *
 * @since 22.1
 */
@Component({
  selector: 'df-toggle',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/toggle';",
  providers: [{ provide: DfFormFieldControl, useExisting: DfToggle }],
  host: {
    class: 'df-toggle',
    '[class.df-toggle-sm]': `sizeApplied() === 'sm'`,
    '[class.df-toggle-lg]': `sizeApplied() === 'lg'`,
    '[attr.id]': 'null',
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
    '(click)': 'handleHostClick($event)'
  },
  template: `
    <input
      #input
      type="checkbox"
      role="switch"
      class="df-toggle-input"
      [id]="id()"
      [attr.aria-label]="ariaLabel() || null"
      [attr.aria-labelledby]="ariaLabelledbyApplied()"
      [attr.aria-describedby]="ariaDescribedbyToggleApplied()"
      [checked]="checked()"
      [disabled]="disabled()"
      (change)="checked.set(input.checked)"
      (blur)="touch.emit()"
    />
    <div class="df-toggle-content" [id]="contentId"><ng-content /></div>
  `
})
export class DfToggle extends DfSizeableFormFieldControl implements FormCheckboxControl {
  /**
   * Checked state of the toggle.
   *
   * @defaultValue `false`
   */
  readonly checked = model<boolean>(false);

  /**
   * Accessible name for the internal `<input>`. Use when the toggle has no visible label
   * (e.g. when projected content describes state, not purpose).
   *
   * Forwarded to the internal `<input>` as `aria-label`. Prefer {@link ariaLabelledby} when a
   * visible label element exists. The string passed here is the complete accessible name.
   */
  readonly ariaLabel = input<string | null>(null, { alias: 'aria-label' });

  /**
   * IDs of one or more elements that label the internal `<input>`.
   *
   * The projected content is exposed as `aria-describedby`, not appended to the accessible name.
   * Consumers only need to pass the id of their label element.
   *
   * Prefer this over {@link ariaLabel} when a visible label element exists.
   */
  readonly ariaLabelledby = input<string | null>(null, { alias: 'aria-labelledby' });

  /**
   * Disabled state of the toggle.
   *
   * @defaultValue `false`
   */
  readonly disabled = input(false, { transform: booleanAttribute });

  /**
   * Emitted when the toggle loses focus, marking the attached form control as touched.
   */
  readonly touch = output<void>();

  /** ID of the projected content wrapper, always exposed through `aria-describedby`. */
  private readonly contentId = generateId();

  /**
   * Resolved `aria-labelledby` for the internal `<input>`.
   *
   * Priority: consumer `aria-labelledby` > associated `<df-label>` id. The projected content is
   * never used as the accessible name - it describes state, not purpose, and is exposed through
   * {@link ariaDescribedbyApplied} instead.
   */
  private readonly ariaLabelledbyApplied = computed(() => this.ariaLabelledby() ?? this.associatedLabelId() ?? null);

  /**
   * Resolved `aria-describedby` for the internal `<input>`.
   *
   * Always includes the projected content wrapper, followed by the IDs contributed by a parent
   * {@link DfFormField}.
   */
  private readonly ariaDescribedbyToggleApplied = computed(
    () => [this.contentId, this.ariaDescribedByApplied()].filter(Boolean).join(' ') || null
  );

  /** The internal `<input>`, which is the focusable element - the host `<df-toggle>` is not. */
  private readonly inputRef = viewChild.required<ElementRef<HTMLInputElement>>('input');

  constructor() {
    super();
    suppressInitialTransition();
  }

  /**
   * Moves focus to the internal `<input>`.
   */
  focus(options?: FocusOptions): void {
    this.inputRef().nativeElement.focus(options);
  }

  /**
   * Forwards host clicks to the internal `<input>` so the projected content acts as a click target
   * without being a `<label>` (which would add a second accessible name). Clicks on the input itself
   * are skipped to avoid toggling twice; a disabled input ignores `click()` natively.
   */
  protected handleHostClick(event: MouseEvent): void {
    if (event.target !== this.inputRef().nativeElement) {
      this.inputRef().nativeElement.click();
    }
  }
}
