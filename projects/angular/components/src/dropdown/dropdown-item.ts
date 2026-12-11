import {
  booleanAttribute,
  computed,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
  type Signal
} from '@angular/core';
import { DfDropdown } from './dropdown';

function dropdownItemRole(explicitRole: Signal<string | null>): Signal<string | null> {
  const dropdown = inject(DfDropdown, { optional: true });
  return computed(() => {
    if (explicitRole() !== null) {
      return explicitRole();
    }
    switch (dropdown?.role()) {
      case 'menu':
        return 'menuitem';
      case 'listbox':
        return 'option';
      case 'tree':
        return 'treeitem';
      default:
        return null;
    }
  });
}

/**
 * Directive representing a button in the dropdown menu.
 * @since 22.0
 */
@Directive({
  selector: 'button[dfDropdownItem]',
  host: {
    class: 'df-dropdown-item',
    '[attr.role]': 'itemRole()',
    '[class.df-active]': 'active()',
    '[disabled]': 'disabled() || null'
  }
})
export class DfDropdownItemButton {
  /**
   * Explicit ARIA role, overriding the role derived from the dropdown.
   *
   * @since 23.0
   */
  readonly role = input<string | null>(null);
  protected readonly itemRole = dropdownItemRole(this.role);

  /**
   * Whether the dropdown item is displayed in its active state.
   *
   * @defaultValue `false`
   */
  readonly active = input(false, { transform: booleanAttribute });

  /**
   * Whether the dropdown item is disabled.
   *
   * @defaultValue `false`
   */
  readonly disabled = input(false, { transform: booleanAttribute });
}

/**
 * Directive representing a link in the dropdown menu.
 * @since 22.0
 */
@Directive({
  selector: 'a[dfDropdownItem]',
  host: {
    class: 'df-dropdown-item',
    '[attr.role]': 'itemRole()',
    '[class.df-active]': 'active()',
    '[attr.aria-disabled]': 'disabled() ? "true" : null',
    '[attr.tabindex]': 'disabled() ? "-1" : null',
    '(keydown)': 'onKeydown($event)'
  }
})
export class DfDropdownItemLink {
  private readonly hostEl = inject<ElementRef<HTMLAnchorElement>>(ElementRef).nativeElement;
  /**
   * Explicit ARIA role, overriding the role derived from the dropdown.
   *
   * @since 23.0
   */
  readonly role = input<string | null>(null);
  protected readonly itemRole = dropdownItemRole(this.role);

  /**
   * Whether the dropdown item is displayed in its active state.`
   *
   * @defaultValue `false`
   */
  readonly active = input(false, { transform: booleanAttribute });

  /**
   * Whether the dropdown item is disabled.
   *
   * @defaultValue `false`
   */
  readonly disabled = input(false, { transform: booleanAttribute });

  constructor() {
    // Angular host listener metadata does not expose capture-phase options. Use a native listener so a
    // disabled link can block clicks before RouterLink or other bubble-phase handlers navigate.
    const destroyRef = inject(DestroyRef);
    const onClickCapture = (event: Event) => {
      if (this.disabled()) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    };
    this.hostEl.addEventListener('click', onClickCapture, { capture: true });
    destroyRef.onDestroy(() => this.hostEl.removeEventListener('click', onClickCapture, { capture: true }));
  }

  protected onKeydown(event: KeyboardEvent) {
    if (this.disabled() && (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar')) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }
}
