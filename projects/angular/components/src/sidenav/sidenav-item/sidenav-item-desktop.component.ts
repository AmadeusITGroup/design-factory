import { NgTemplateOutlet } from '@angular/common';
import { Component, ElementRef, computed, effect, linkedSignal, viewChild } from '@angular/core';
import { DfIcon, ɵchevronDown } from '@design-factory/angular/icon';
import { ɵDfOverflowTooltipTrigger } from '@design-factory/angular/tooltip/overflow';
import { DfSidenavItemBaseComponent } from './sidenav-item-base.component';

/**
 * Component representing an item in the sidenav for desktop devices
 * The item represents a container which can hold other items or links
 * @internal
 */
@Component({
  selector: 'df-sidenav-item-desktop',
  template: `
    <button
      class="df-sidenav-button"
      [class.df-sidenav-active-level]="sidenav.isMinimized() && hasActiveChildren() && isFirstLevel"
      [class.df-sidenav-active]="hasActiveChildren()"
      (click)="toggleCollapse()"
      [attr.aria-expanded]="!displayCollapsed()"
      [attr.aria-label]="label()"
      [dfOverflowTooltipTrigger]="labelEl()?.nativeElement"
      [dfTooltip]="label()"
      dfTooltipPlacement="end"
    >
      <ng-content select="[dfSidenavIcon]" />
      @if (icon()) {
        <df-icon class="{{ icon() }}" />
      }
      @if (!sidenav.isMinimized()) {
        <span #labelEl class="df-sidenav-label" [attr.data-label]="label()">{{ label() }}</span>
        <df-icon [class.expanded]="!displayCollapsed()" class="df-sidenav-collapse-toggle" [icon]="chevronDownIcon" />
      }
    </button>

    <div [class.df-sidenav-item-hidden]="displayCollapsed()" [attr.aria-hidden]="displayCollapsed()" role="list">
      <ng-container [ngTemplateOutlet]="content" />
    </div>
    <ng-template #content>
      <ng-content />
    </ng-template>
  `,
  host: {
    '[class.df-hidden]': '!isVisible() || (sidenav.isMinimized() && (!isFirstLevel || !wrapperHasIconContent()))'
  },
  imports: [NgTemplateOutlet, DfIcon, ɵDfOverflowTooltipTrigger]
})
export class DfSidenavItemDesktopComponent extends DfSidenavItemBaseComponent {
  private readonly labelEl = viewChild<ElementRef<HTMLElement>>('labelEl');
  private readonly chevronDownIcon = ɵchevronDown;

  protected override readonly childLinks = computed(() =>
    this.wrapperInstance['childrenLinks']().map((link) => link['desktopInstance']())
  );
  protected override readonly childItems = computed(() =>
    this.wrapperInstance['childrenItems']().map((item) => item['desktopInstance']())
  );

  private readonly isVisible = computed(() => {
    const search = this.sidenav['searchTerm']().toLowerCase().trim() || '';
    if (!search) {
      return true;
    }
    return this.childLinks().some((link) => link?.['isVisible']());
  });

  private readonly isSearching = computed(() => !!this.sidenav['searchTerm']().trim() && !this.sidenav.isMinimized());

  /**
   * Collapsed state used while searching. It is kept apart from the user's `collapsed` model so that
   * clearing the search restores the state the user had before. It resets to expanded whenever the search term changes.
   */
  private readonly searchCollapsed = linkedSignal({
    source: () => this.sidenav['searchTerm']().trim(),
    computation: () => false
  });

  /**
   * Collapsed state actually rendered: the search state while searching, the user's state otherwise.
   */
  protected readonly displayCollapsed = computed(() =>
    this.isSearching() ? this.searchCollapsed() : this.collapsed()
  );

  override toggleCollapse() {
    // allow expanding/collapsing while searching
    if (this.isSearching()) {
      this.searchCollapsed.update((collapsed) => !collapsed);
    } else {
      super.toggleCollapse();
    }
  }

  constructor() {
    super();
    // Automatically collapse when minimized
    effect(() => {
      if (this.sidenav.isMinimized()) {
        this.collapsed.set(true);
      }
    });

    // Auto-expand when the child is active and sidenav is not minimized
    effect(() => {
      if (this.hasActiveChildren() && !this.sidenav.isMinimized()) {
        this.collapsed.set(false);
      }
    });
  }
}
