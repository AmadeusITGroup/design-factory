import { NgTemplateOutlet } from '@angular/common';
import { Component, computed } from '@angular/core';
import { DfIcon, ɵarrowLeft, ɵchevronRight } from '@design-factory/angular/icon';
import { DfSidenavItemBaseComponent } from './sidenav-item-base.component';

/**
 * Component representing an item in the sidenav for mobile devices
 * The item represents a container which can hold other items or links
 * @internal
 */
@Component({
  selector: 'df-sidenav-item-mobile',
  template: `
    @if (shouldShowMobileHeader()) {
      <div class="df-sidenav-mobile-header df-sidenav-mobile" role="listitem">
        <button class="df-sidenav-button" (click)="handleBackClick()" [class.df-sidenav-active]="hasActiveChildren()">
          <df-icon class="df-sidenav-mobile-header-back-arrow" [icon]="arrowLeftIcon" />
          <ng-content select="[dfSidenavIcon]" />
          @if (icon()) {
            <df-icon class="{{ icon() }}" />
          }
          <span class="df-sidenav-label" [attr.data-label]="label()">{{ label() }}</span>
        </button>
      </div>
    }

    <!-- Regular item button (hidden when it's the active mobile panel) -->
    @if (isVisibleInList()) {
      <button class="df-sidenav-button" (click)="handleItemClick()" [class.df-sidenav-active]="hasActiveChildren()">
        <ng-content select="[dfSidenavIcon]" />
        @if (icon()) {
          <df-icon class="{{ icon() }}" />
        }
        @if (!sidenav.isMinimized()) {
          <span class="df-sidenav-label" [attr.data-label]="label()">{{ label() }}</span>
          <!-- Mobile: Show forward arrow for items with children -->
          <df-icon class="df-sidenav-collapse-toggle" [icon]="chevronRightIcon" />
        }
      </button>
    }

    <!-- Children container - rendered separately from the button -->
    @if (shouldShowChildren()) {
      <div role="list" class="df-sidenav-mobile">
        <ng-container [ngTemplateOutlet]="content" />
      </div>
    }

    <ng-template #content>
      <ng-content />
    </ng-template>
  `,
  host: {
    class: 'df-sidenav-mobile',
    '[class.df-hidden]':
      'shouldHideComponent() || (sidenav.isMinimized() && (!isFirstLevel || !wrapperHasIconContent()))'
  },
  imports: [NgTemplateOutlet, DfIcon]
})
export class DfSidenavItemMobileComponent extends DfSidenavItemBaseComponent {
  private readonly arrowLeftIcon = ɵarrowLeft;
  private readonly chevronRightIcon = ɵchevronRight;

  protected override readonly childLinks = computed(() =>
    this.wrapperInstance['childrenLinks']().map((link) => link['mobileInstance']())
  );
  protected override readonly childItems = computed(() =>
    this.wrapperInstance['childrenItems']().map((item) => item['mobileInstance']())
  );
  private readonly isSearching = computed(() => !!this.sidenav['searchTerm']().trim());

  // Check if this item is in the navigation path (is an ancestor of current panel)
  private readonly isInNavigationPath = computed(() =>
    this.sidenav['mobileNavigationStack']().includes(this.wrapperInstance)
  );

  // Check if this item should show as mobile header
  private readonly shouldShowMobileHeader = computed(() => {
    // Don't show header when searching
    if (this.isSearching()) {
      return false;
    }
    return this.sidenav['currentMobilePanel']() === this.wrapperInstance;
  });

  // Determine if this item's children should be visible
  private readonly shouldShowChildren = computed(() => {
    // Mobile with search: show children to display matching links
    if (this.isSearching()) {
      return this.childLinks().some((link) => link?.['isVisible']());
    }
    // Mobile without search: show if this item is in the navigation path
    return this.isInNavigationPath();
  });

  // Determine if this item should be visible in the list
  private readonly isVisibleInList = computed(() => {
    // Mobile with search: don't show items, only links (items just provide structure)
    if (this.isSearching()) {
      return false;
    }

    // Mobile without search: use navigation levels
    const currentPanel = this.sidenav['currentMobilePanel']();

    if (currentPanel === null) {
      // Root level: show only first-level items
      return this.isFirstLevel && this.isVisible();
    } else if (currentPanel === this.parentItem) {
      // This is the active panel, don't show it in the list (it's in the header)
      return false;
    } else {
      // Show items whose parent matches the current panel
      const parentMobile = this.parentItem?.['parentWrapper'];
      return parentMobile === currentPanel && this.isVisible();
    }
  });

  // Determine if the entire component should be hidden
  private readonly shouldHideComponent = computed(() => {
    // Don't hide if this is the current mobile panel showing its children
    if (this.shouldShowMobileHeader()) {
      return false;
    }
    // Otherwise, use the regular visibility logic
    return !this.isVisibleInList() && !this.shouldShowChildren();
  });

  private readonly isVisible = computed(() => {
    const search = this.sidenav['searchTerm']().toLowerCase().trim() || '';
    if (!search) {
      return true;
    }

    // Check if this item's label matches
    return this.label().toLowerCase().includes(search);
  });

  /**
   * Handle click event on the item
   */
  protected handleItemClick() {
    this.sidenav.navigateToChildren(this.wrapperInstance);
  }

  /**
   * Handle click event on the header back button
   */
  protected handleBackClick() {
    this.sidenav.navigateBack();
  }
}
