import {
  booleanAttribute,
  Component,
  DestroyRef,
  Directive,
  ElementRef,
  HostAttributeToken,
  inject,
  input,
  signal,
  ViewEncapsulation
} from '@angular/core';
import { ɵDfButtonHost } from '@design-factory/angular/button';

/**
 * Shared by every list group item kind: lays the item out as a row while it contains a
 * `df-list-group-item-content`, which injects this directive to toggle `structured`.
 *
 * @since 23.0
 * @internal
 */
@Directive({
  host: { '[class.df-list-group-item-structured]': 'structured()' }
})
export class ɵDfListGroupItemStructure {
  readonly structured = signal(false);
}

/**
 * A presentational group of items. Native list semantics are kept on `ul` / `ol` hosts; a `div` host has no role
 * unless the consumer sets one (e.g. `role="group"` with a label). A static role set by the consumer is always kept.
 *
 * @since 23.0
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- Attribute component on a native element.
  selector: 'ul[dfListGroup], ol[dfListGroup], div[dfListGroup]',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/list-group';",
  host: {
    class: 'df-list-group',
    '[class.df-list-group-borderless]': 'borderless()',
    '[attr.role]': 'role'
  },
  template: '<ng-content />'
})
export class DfListGroup {
  /**
   * Removes the outer border and radius, keeping separators and inline padding.
   *
   * @defaultValue `false`
   */
  readonly borderless = input(false, { transform: booleanAttribute });

  // A static role set by the consumer (e.g. `role="group"`) is kept. Otherwise, `list-style: none` makes
  // Safari / VoiceOver drop list semantics, so they are restored explicitly on `ul` / `ol` hosts.
  private readonly role =
    inject(new HostAttributeToken('role'), { optional: true }) ||
    (['ul', 'ol'].includes(inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName.toLowerCase())
      ? 'list'
      : null);
}

/**
 * Static list group item. It is not interactive but may contain independent controls.
 *
 * @since 23.0
 */
@Directive({
  selector: 'li[dfListGroupItem], div[dfListGroupItem]',
  hostDirectives: [ɵDfListGroupItemStructure],
  host: { class: 'df-list-group-item' }
})
export class DfListGroupItem {}

/**
 * Action or selection list group item on a native `<button>`. Its type defaults to `button`.
 *
 * @since 23.0
 */
@Directive({
  selector: 'button[dfListGroupItem]',
  hostDirectives: [ɵDfListGroupItemStructure, { directive: ɵDfButtonHost, inputs: ['type', 'disabled'] }],
  host: {
    class: 'df-list-group-item df-list-group-item-action',
    '[class.df-active]': 'active()',
    '[attr.aria-current]': 'active() ? "true" : null'
  }
})
export class DfListGroupItemButton {
  /**
   * Persistent current state: displays the item as active and sets `aria-current="true"`.
   *
   * @defaultValue `false`
   */
  readonly active = input(false, { transform: booleanAttribute });
}

/**
 * List group item on a native `<a>`, mainly for migrating legacy markup. List group is not intended for navigation.
 * A disabled link blocks navigation and leaves the tab order.
 *
 * @since 23.0
 */
@Directive({
  selector: 'a[dfListGroupItem]',
  hostDirectives: [ɵDfListGroupItemStructure, { directive: ɵDfButtonHost, inputs: ['disabled', 'tabindex'] }],
  host: {
    class: 'df-list-group-item df-list-group-item-action',
    '[class.df-active]': 'active()',
    '[attr.aria-current]': 'active() ? "page" : null'
  }
})
export class DfListGroupItemLink {
  /**
   * Current link: displays the item as active and sets `aria-current="page"`.
   *
   * @defaultValue `false`
   */
  readonly active = input(false, { transform: booleanAttribute });
}

/**
 * Text block of a structured item. It grows to fill the row and stacks its children vertically.
 * Its presence lays the parent item out as a row: content placed before it is the leading slot, a
 * `df-list-group-item-trailing` placed after it is the trailing slot.
 *
 * @since 23.0
 */
@Component({
  selector: 'df-list-group-item-content',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'df-list-group-item-content' },
  template: '<ng-content />'
})
export class DfListGroupItemContent {
  constructor() {
    const item = inject(ɵDfListGroupItemStructure, { optional: true });
    if (item) {
      item.structured.set(true);
      inject(DestroyRef).onDestroy(() => item.structured.set(false));
    }
  }
}

/**
 * Primary text of a structured item. It is not a heading and wraps; truncation is up to the consumer.
 *
 * @since 23.0
 */
@Component({
  selector: 'df-list-group-item-title',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'df-list-group-item-title' },
  template: '<ng-content />'
})
export class DfListGroupItemTitle {}

/**
 * Secondary text of a structured item, smaller and muted. It wraps; truncation is up to the consumer.
 *
 * @since 23.0
 */
@Component({
  selector: 'df-list-group-item-description',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'df-list-group-item-description' },
  template: '<ng-content />'
})
export class DfListGroupItemDescription {}

/**
 * Trailing slot of a structured item, for dates, badges, status, counters or, in static items only, independent
 * actions.
 *
 * @since 23.0
 */
@Component({
  selector: 'df-list-group-item-trailing',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'df-list-group-item-trailing',
    '[class.df-list-group-item-trailing-centered]': 'centered()'
  },
  template: '<ng-content />'
})
export class DfListGroupItemTrailing {
  /**
   * Vertically centers the trailing content in the row. By default, it aligns to the top.
   *
   * @defaultValue `false`
   */
  readonly centered = input(false, { transform: booleanAttribute });
}
