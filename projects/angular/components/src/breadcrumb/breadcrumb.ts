import { Component, computed, contentChildren, forwardRef, inject, input, ViewEncapsulation } from '@angular/core';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { DfIcon, ɵchevronRight, ɵarrowLeft } from '@design-factory/angular/icon';
import { generateId } from '@design-factory/core/utils/id';

/**
 * Breadcrumb navigation container. Expects {@link DfBreadcrumbItem} children.
 *
 * @since 22.1.0
 */
@Component({
  selector: 'df-breadcrumb',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/breadcrumb';",
  host: {
    class: 'df-breadcrumb',
    role: 'navigation',
    '[attr.aria-label]': 'ariaLabel()'
  },
  template: `
    <div class="df-breadcrumb-list" role="list">
      <ng-content />
    </div>
  `
})
export class DfBreadcrumb {
  /** Accessible name for the navigation landmark (`aria-label`). */
  readonly ariaLabel = input.required<string>({ alias: 'aria-label' });

  private readonly items = contentChildren<DfBreadcrumbItem>(forwardRef(() => DfBreadcrumbItem));
}

/**
 * Breadcrumb list item. The last sibling gets `aria-current="page"`.
 * Project an `<a dfBreadcrumbLink>` for navigation.
 * On mobile (< 576 px) all but the last two items are hidden automatically.
 *
 * @since 22.1.0
 */
@Component({
  selector: 'df-breadcrumb-item',
  host: {
    class: 'df-breadcrumb-item',
    role: 'listitem',
    '[attr.aria-current]': "isCurrentPage() ? 'page' : null",
    '[class.df-hidden]': 'isMobile() && !isLastTwo()'
  },
  template: `
    <ng-content />
    @if (!isCurrentPage()) {
      <df-icon class="df-breadcrumb-separator" [icon]="chevronRightIcon" />
    }
  `,
  imports: [DfIcon]
})
export class DfBreadcrumbItem {
  private readonly chevronRightIcon = ɵchevronRight;

  private readonly id = generateId();

  private readonly breadcrumb = inject(DfBreadcrumb);

  private readonly index = computed(() => this.breadcrumb['items']().findIndex((item) => item.id === this.id));

  private readonly isCurrentPage = computed(() => this.index() === this.breadcrumb['items']().length - 1);

  private readonly isLastTwo = computed(() => this.index() >= this.breadcrumb['items']().length - 2);

  private readonly isSmUp = trackWindow('sm');

  /** True when viewport is below the `sm` breakpoint (< 576 px). */
  private readonly isMobile = computed(() => !this.isSmUp());
}

/**
 * Directive for the `<a>` inside a {@link DfBreadcrumbItem}.
 * Renders a decorative back-arrow on the second-to-last item at mobile breakpoint.
 *
 * @since 22.1.0
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'a[dfBreadcrumbLink]',
  template: `
    @if (isPreviousToLast() && isMobile()) {
      <df-icon class="df-breadcrumb-back-arrow" [icon]="arrowLeftIcon" />
    }
    <ng-content />
  `,
  imports: [DfIcon]
})
export class DfBreadcrumbLink {
  private readonly arrowLeftIcon = ɵarrowLeft;

  private readonly item = inject(DfBreadcrumbItem);
  private readonly breadcrumb = inject(DfBreadcrumb);

  private readonly isPreviousToLast = computed(() => {
    const items = this.breadcrumb['items']();
    return items.length > 2 && items[items.length - 2] === this.item;
  });

  private readonly isSmUp = trackWindow('sm');

  /** True when viewport is below the `sm` breakpoint (< 576 px). */
  private readonly isMobile = computed(() => !this.isSmUp());
}
