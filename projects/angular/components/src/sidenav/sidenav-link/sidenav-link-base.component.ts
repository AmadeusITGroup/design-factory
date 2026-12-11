import { booleanAttribute, computed, contentChild, Directive, inject, input, signal } from '@angular/core';
import { IsActiveMatchOptions } from '@angular/router';
import { DfSidenavComponent } from '../sidenav';
import { DfSidenavItemComponent } from '../sidenav-item/sidenav-item.component';
import { booleanUndefinedAttribute } from '@design-factory/angular/internals';
import type { DfSidenavLinkMode } from './sidenav-link.component';

/**
 * Base link class that is extended by desktop and mobile link components
 * @internal
 */
@Directive()
export abstract class DfSidenavLinkBaseComponent {
  /**
   * The router link path for to the link
   */
  readonly linkPath = input.required<string>();
  /**
   * The label of the link
   */
  readonly label = input.required<string>();
  /**
   * The icon class name or inline content (e.g., font awesome class)
   */
  readonly icon = input('');
  /**
   * Whether the wrapper component has icon content (internally used)
   */
  readonly wrapperHasIconContent = input(false);
  /**
   * Optional navigation mode used when external is false.
   */
  readonly linkMode = input<DfSidenavLinkMode>();
  /**
   * Forces this link to render as an external plain anchor (`href` + `target="_blank"`).
   * Takes precedence over linkMode for backwards compatibility.
   */
  readonly external = input(false, { transform: booleanAttribute });
  /**
   * Explicitly sets the active state of the link.
   * When `undefined` (default), active state is determined by the Angular Router.
   * When set to true/false, this value overrides router-derived active state.
   */
  readonly active = input(undefined, { transform: booleanUndefinedAttribute });
  /**
   * Active state reported by RouterLinkActive when router navigation is used.
   */
  protected readonly routerIsActive = signal(false);
  /**
   * Effective active state used by the link and parent wrappers.
   */
  readonly isActiveLink = computed(() => this.active() ?? this.routerIsActive());
  /**
   * Resolved navigation mode used by the link component. The external flag takes precedence for backwards compatibility.
   */
  protected readonly resolvedLinkMode = computed<DfSidenavLinkMode>(() =>
    this.external() ? 'external' : (this.linkMode() ?? 'router')
  );
  /**
   * Options to determine when the router link is considered active
   */
  readonly routerLinkActiveOptions = input<IsActiveMatchOptions | { exact: boolean }>({ exact: false });

  protected readonly sidenav = inject(DfSidenavComponent);
  protected readonly parentItem = inject(DfSidenavItemComponent, {
    optional: true,
    skipSelf: true
  });
  protected readonly isFirstLevel = this.parentItem === null;
  protected readonly iconContent = contentChild('dfSidenavIcon');

  /**
   * Computed signal indicating if the link is visible based on search term
   */
  protected readonly isVisible = computed(() => {
    const search = this.sidenav['searchTerm']().toLowerCase().trim() || '';
    if (!search) {
      return true;
    }
    return this.label().toLowerCase().includes(search);
  });

  protected toggleSidenavOnSmallScreen() {
    if (this.sidenav['isSmallScreen']()) {
      this.sidenav.toggleMinimize();
    }
    return true;
  }
}
