/* eslint-disable @angular-eslint/component-selector */
import { booleanAttribute, Component, effect, ElementRef, inject, input } from '@angular/core';
import { ɵDfButtonHost, ɵDfButtonVisual } from '@design-factory/angular/button';
import { DfIcon, ɵchevronUp, ɵchevronDown } from '@design-factory/angular/icon';
import { DfDropdown } from './dropdown';

/**
 * Component representing the toggle button of a dropdown, which is used to toggle the visibility of the dropdown menu.
 * @since 22.0
 */
@Component({
  selector: 'button[dfDropdownToggle]',
  imports: [DfIcon],
  template: `
    <ng-content />
    @if (!iconOnly()) {
      <df-icon [icon]="dropdown().isOpen() ? chevronUpIcon : chevronDownIcon" />
    }
  `,
  hostDirectives: [
    {
      directive: ɵDfButtonVisual,
      inputs: ['variant', 'appearance', 'size', 'transparent', 'mirror']
    },
    {
      directive: ɵDfButtonHost,
      inputs: ['disabled']
    }
  ],
  host: {
    class: 'df-dropdown-toggle',
    '[class.df-show]': 'dropdown().isOpen()',
    '[class.df-btn-icononly]': 'iconOnly()'
  }
})
export class DfDropdownToggle {
  private readonly chevronDownIcon = ɵchevronDown;
  private readonly chevronUpIcon = ɵchevronUp;

  /**
   * The dropdown instance controlled by this toggle element.
   *
   * Pass the referenced {@link DfDropdown} instance to connect the host button to its menu.
   */
  readonly dropdown = input.required<DfDropdown>({ alias: 'dfDropdownToggle' });

  /**
   * When true, hides the chevron icon for icon-only dropdown buttons.
   *
   * **Accessibility:** When using `iconOnly`, you must provide an `aria-label` attribute on the button element.
   *
   * @example
   * ```html
   * <button [dfDropdownToggle]="menu" iconOnly aria-label="More options">
   *   <df-icon class="fa-light fa-ellipsis-v" />
   * </button>
   * ```
   *
   * @defaultValue `false`
   */
  readonly iconOnly = input(false, { transform: booleanAttribute });

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    effect(() => {
      this.dropdown()['toggleElement'].set(element);
    });
  }
}
