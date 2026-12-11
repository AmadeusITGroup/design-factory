import { UseDirective } from '@design-factory/angular/internals';
import { Component, contentChildren, effect, input, model, output, untracked } from '@angular/core';
import { type FormValueControl } from '@angular/forms/signals';
import { DfAccordionBase } from './accordion.base';
import { DfAccordionItemSelectable } from './accordion-item.selectable';

/**
 * A selectable accordion is a vertically stacked list of headers with built-in radio inputs,
 * following the radio-group pattern. Expanding an item selects it.
 *
 * Each header and content section is a selectable accordion-item.
 *
 * This component is a container for these items and provides an API to handle them.
 * It always enforces `closeOthers` behavior (only one item open at a time)
 * and uses `role="radiogroup"` for accessibility.
 *
 * It integrates with Angular signal forms by implementing {@link FormValueControl}.
 * Bind a field with `[formField]`; the {@link DfAccordionSelectable#value | value} holds the
 * selected option. Each item's `value` input is the option id.
 *
 * @since 22.0.0
 */
@Component({
  selector: 'df-accordion-selectable',
  imports: [UseDirective],
  template: `
    <div
      [dfUse]="directives.accordionDirective"
      class="df-accordion df-accordion-selectable {{ state.accordionClassName() }}"
      role="radiogroup"
      [attr.aria-label]="ariaLabel() || null"
      [attr.aria-labelledby]="ariaLabelledBy() || null"
    >
      <ng-content />
    </div>
  `
})
export class DfAccordionSelectable extends DfAccordionBase implements FormValueControl<string> {
  /**
   * The id of the accordion. Used to derive the radio group name for selectable items.
   */
  readonly id = input<string>();

  /**
   * Accessible label for the radiogroup.
   * Use when there is no visible heading that can be referenced by `ariaLabelledBy`.
   */
  readonly ariaLabel = input<string>();

  /**
   * ID of an element that labels this radiogroup.
   * Preferred over `ariaLabel` when a visible heading exists.
   */
  readonly ariaLabelledBy = input<string>();

  /**
   * The selected option of the radio group. Synced with a bound field via `[formField]`.
   * Matches the `value` input of the expanded item.
   */
  readonly value = model<string>('');

  /**
   * Whether the whole group is disabled. Bound automatically from the field's disabled state.
   * Disables every item. To disable a single option, set `disabled` on that item.
   *
   * @defaultValue `false`
   */
  readonly disabled = input(false);

  /**
   * Emitted when the user changes the selection. Marks the bound field as touched.
   */
  readonly touch = output<void>();

  private readonly selectableItems = contentChildren(DfAccordionItemSelectable);

  constructor() {
    super();
    this._agnosWidget.patch({ selectable: true });
    this.syncExpandedItemWithValue();
  }

  /**
   * Down-sync: keep the expanded item in sync with the selected value.
   * - a value matching an item expands it (closeOthers collapses the rest);
   * - clearing a previously-selected value (e.g. `reset('')`) collapses the open item,
   *   so clearing the bound field also clears the accordion visually.
   *
   * `hasSelection` guards the collapse branch so it runs only once a real value has been
   * selected, never on the initial render — otherwise an item opened via `[expanded]` with
   * an empty field would be collapsed immediately.
   */
  private syncExpandedItemWithValue(): void {
    let hasSelection = false;
    effect(() => {
      const selected = this.value();
      const items = this.selectableItems();
      const matchingItem = items.find((item) => item.value() === selected);
      untracked(() => {
        if (matchingItem) {
          if (!matchingItem.isExpanded()) {
            void matchingItem.expand();
          }
          hasSelection = true;
        } else if (hasSelection) {
          items.forEach((item) => {
            if (item.isExpanded()) {
              void item.collapse();
            }
          });
          hasSelection = false;
        }
      });
    });
  }

  /**
   * Up-sync: called by a selectable item when it expands, to select its value.
   *
   * Ignores no-op re-entrancy: expanding the matching item during down-sync calls this again
   * with the value that is already selected. Skipping that keeps `touch` (and the field's
   * touched state) tied to real user interaction rather than programmatic value changes.
   * @internal
   */
  selectValue(value: string | undefined): void {
    if (value !== undefined && untracked(this.value) !== value) {
      this.value.set(value);
      this.touch.emit();
    }
  }
}
