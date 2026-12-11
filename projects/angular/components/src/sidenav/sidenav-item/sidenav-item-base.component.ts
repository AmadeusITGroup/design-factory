import { computed, contentChild, Directive, inject, input, model, Signal } from '@angular/core';
import { DfSidenavLinkBaseComponent } from '../sidenav-link/sidenav-link-base.component';
import { DfSidenavComponent } from '../sidenav';
import { DfSidenavItemComponent } from './sidenav-item.component';

/**
 * Base item class that is extended by desktop and mobile item components
 * The item represents a container which can hold other items or links
 * Handles collapsed state
 * @internal
 */
@Directive()
export abstract class DfSidenavItemBaseComponent {
  /**
   * The label of the item
   */
  readonly label = input.required<string>();
  /**
   * Collapsed state of the item
   * Only used for the desktop version
   * @defaultValue `false`
   */
  readonly collapsed = model(false);
  /**
   * The icon class name or inline content (e.g., font awesome class)
   * @defaultValue `''`
   */
  readonly icon = input('');
  /**
   * Whether the wrapper component has icon content (internally used)
   * @defaultValue `false`
   */
  readonly wrapperHasIconContent = input(false);

  protected readonly sidenav = inject(DfSidenavComponent);
  protected readonly wrapperInstance = inject(DfSidenavItemComponent);

  // check for the parent item to determine nesting level
  protected readonly parentItem = inject(DfSidenavItemComponent, {
    optional: true,
    skipSelf: true
  });
  protected readonly isFirstLevel = this.parentItem?.['parentWrapper'] === null;

  protected readonly iconContent = contentChild('dfSidenavIcon');

  protected abstract childLinks: Signal<readonly (DfSidenavLinkBaseComponent | undefined)[]>;
  protected abstract childItems: Signal<readonly (DfSidenavItemBaseComponent | undefined)[]>;

  protected readonly hasActiveLinks = computed(() => this.childLinks().some((link) => link?.isActiveLink()));
  protected readonly hasActiveItems = computed(() => this.childItems().some((item) => item?.hasActiveLinks()));
  protected readonly hasActiveChildren = computed(() => this.hasActiveLinks() || this.hasActiveItems());

  /**
   * Computed signal indicating if the item has visible children
   */
  protected readonly hasVisibleChildren = computed(() => this.childLinks().some((link) => link?.['isVisible']()));

  /**
   * Method to toggle the collapsed state of the item
   * If the sidenav is minimized, it will expand it and uncollapse the item
   */
  toggleCollapse() {
    if (this.sidenav.isMinimized()) {
      this.sidenav.toggleMinimize(false);
      this.collapsed.set(false);
    } else {
      this.collapsed.set(!this.collapsed());
    }
  }
}
