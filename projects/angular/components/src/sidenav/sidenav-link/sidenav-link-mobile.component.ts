import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DfIcon, ɵarrowRight } from '@design-factory/angular/icon';
import { DfSidenavLinkBaseComponent } from './sidenav-link-base.component';
import { DfSidenavLinkComponent } from './sidenav-link.component';

/**
 * Component representing a leaf in the sidenav for mobile devices
 * @internal
 */
@Component({
  selector: 'df-sidenav-link-mobile',
  template: `
    @switch (resolvedLinkMode()) {
      @case ('router') {
        <a
          class="df-sidenav-button df-sidenav-breadcrumb-button"
          routerLinkActive
          [class.df-sidenav-active-level]="isActiveLink()"
          [attr.aria-current]="isActiveLink() ? 'page' : null"
          (isActiveChange)="routerIsActive.set($event)"
          [routerLink]="linkPath()"
          [routerLinkActiveOptions]="routerLinkActiveOptions()"
          (click)="toggleSidenavOnSmallScreen()"
        >
          <ng-container [ngTemplateOutlet]="content" />
        </a>
      }
      @case ('href') {
        <a
          class="df-sidenav-button df-sidenav-breadcrumb-button"
          [class.df-sidenav-active-level]="isActiveLink()"
          [href]="linkPath()"
          [attr.aria-current]="isActiveLink() ? 'page' : null"
          (click)="toggleSidenavOnSmallScreen()"
        >
          <ng-container [ngTemplateOutlet]="content" />
        </a>
      }
      @case ('external') {
        <a
          class="df-sidenav-button df-sidenav-breadcrumb-button df-link-external"
          [class.df-sidenav-active-level]="isActiveLink()"
          [href]="linkPath()"
          target="_blank"
          [attr.aria-current]="isActiveLink() ? 'page' : null"
          (click)="toggleSidenavOnSmallScreen()"
        >
          <ng-container [ngTemplateOutlet]="content" />
        </a>
      }
    }
    <ng-template #content>
      <ng-content select="[dfSidenavIcon]" />
      @if (icon()) {
        <df-icon class="{{ icon() }}" />
      }
      @if (!sidenav.isMinimized()) {
        <div class="df-sidenav-link-content-mobile">
          <span class="df-sidenav-label" [attr.data-label]="label()">{{ label() }}</span>
          @if (isSearching() && breadcrumbPath().length > 0) {
            <small class="df-sidenav-breadcrumb">
              @for (item of breadcrumbPath(); track $index) {
                <span>{{ item }}</span>
                @if (!$last) {
                  <df-icon [icon]="arrowRightIcon" />
                }
              }
            </small>
          }
        </div>
      }
    </ng-template>
  `,
  host: {
    '[class.df-hidden]': '!isVisibleInList() || (sidenav.isMinimized() && (!isFirstLevel || !wrapperHasIconContent()))',
    style: 'display: flex;'
  },
  imports: [RouterLink, RouterLinkActive, NgTemplateOutlet, DfIcon]
})
export class DfSidenavLinkMobileComponent extends DfSidenavLinkBaseComponent {
  private readonly arrowRightIcon = ɵarrowRight;

  // Inject link wrapper to get parent wrapper reference
  private readonly linkWrapper = inject(DfSidenavLinkComponent);

  private readonly currentMobilePanel = computed(() => this.sidenav['currentMobilePanel']() ?? null);
  private readonly isSearching = computed(() => !!this.sidenav['searchTerm']().trim());

  private readonly isVisibleInList = computed(() => {
    const currentPanel = this.currentMobilePanel();
    const parentWrapper = this.linkWrapper['parentWrapper'];
    // Mobile with search: show all matching links regardless of level
    if (this.isSearching()) {
      return this.isVisible();
    }

    // Mobile without search: use navigation levels
    if (currentPanel === null) {
      // Root level: show only first-level links
      return this.isFirstLevel && this.isVisible();
    } else {
      // Show links whose parent item wrapper matches the current panel
      return parentWrapper === currentPanel && this.isVisible();
    }
  });

  // Build breadcrumb path for mobile search view
  private readonly breadcrumbPath = computed(() => {
    const path: string[] = [];
    let currentItem = this.parentItem;
    // Walk up the parent chain
    while (currentItem?.label()) {
      path.unshift(currentItem.label());
      const grandParent = currentItem?.['parentWrapper'];
      currentItem = grandParent || null;
    }
    return path;
  });
}
