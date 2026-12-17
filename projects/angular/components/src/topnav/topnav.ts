import { isPlatformBrowser, NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  Component,
  computed,
  contentChild,
  effect,
  inject,
  input,
  isDevMode,
  model,
  PLATFORM_ID,
  signal,
  ViewEncapsulation
} from '@angular/core';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { DfIconButton } from '@design-factory/angular/button';
import { ɵbars, ɵxmark } from '@design-factory/angular/icon';
import { DfSideNavInputNode } from '@design-factory/angular/sidenav';
import { DfTopNavNavigation } from './navigation/topnav-navigation';
import { DfTopNavNavigationItem } from './navigation/topnav-navigation-item';
import { DfTopNavNavigationLink } from './navigation/topnav-navigation-link';
import { DfTopNavQuickActions } from './quick-actions/topnav-quick-actions';
import { booleanUndefinedAttribute, suppressInitialTransition } from '@design-factory/angular/internals';
/**
 * @import { DfAppContainer } from '@design-factory/angular/topnav';
 */

/**
 * TopNav (Top Navigation Bar) provides consistent access to product-level navigation and global actions across Amadeus applications.
 *
 * It is recommended to be used with a {@link DfAppContainer} to ensure the correct layout and responsiveness, but it can also be used without it if needed.
 *
 * See {@link https://design-factory.amadeus.net/components/topnav|Design Factory documentation} for details and examples.
 * @since 21.1
 */
@Component({
  selector: 'df-topnav',
  template: `
    <ng-template #navContent>
      <ng-content select="df-topnav-navigation" />
    </ng-template>
    <header class="df-topnav-header">
      <nav
        class="df-topnav-nav"
        [class.df-topnav-nav-basic]="mainNavAppliedStyle() === 'basic'"
        [class.df-topnav-nav-mirror]="mainNavAppliedStyle() === 'mirror'"
        [class.df-topnav-nav-border]="mainNavAppliedStyle() === 'basic' && !appliedSuperheader()"
        aria-label="Main"
        i18n-aria-label="@@df.topnav.main-nav.ariaLabel"
      >
        @if (showToggle() || (!isBrowser && inAppContainer() && navElements().length) || sidenavContent().length) {
          <button
            dfIconButton
            appearance="text"
            variant="neutral"
            transparent
            [mirror]="mainNavAppliedStyle() === 'mirror'"
            aria-label="Toggle navigation menu"
            i18n-aria-label="@@df.topnav.toggle-sidenav.ariaLabel"
            (click)="navExpanded.set(!navExpanded())"
            aria-haspopup="dialog"
            class="df-topnav-toggle-button"
            [class.df-topnav-toggle-button-auto]="!showToggle()"
            [icon]="isBrowser && navExpanded() ? xmarkIcon : barsIcon"
          ></button>
        }
        <ng-content select="df-topnav-brand" />
        @if (!appliedSuperheader() && (!inAppContainer() || isXl())) {
          <ng-container *ngTemplateOutlet="navigationContainer() ? navContent : null" />
        }
        <ng-content select="df-topnav-quick-actions" />
      </nav>
      @if (appliedSuperheader() && (!inAppContainer() || isLg())) {
        <nav
          class="df-topnav-nav df-topnav-nav-secondary"
          [class.df-topnav-nav-basic]="mainNavAppliedStyle() === 'mirror'"
          [class.df-topnav-nav-mirror]="mainNavAppliedStyle() === 'basic'"
          aria-label="Secondary"
          i18n-aria-label="@@df.topnav.secondary-nav.ariaLabel"
        >
          <ng-container *ngTemplateOutlet="navigationContainer() ? navContent : null" />
        </nav>
      }
    </header>
  `,
  styles: "@use '@design-factory/components-styles/topnav/topnav';",
  imports: [DfIconButton, NgTemplateOutlet],
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'df-topnav',
    '[attr.data-agnos-ignore-inert]': 'aboveDrawerBackdrop() || null'
  }
})
export class DfTopNav {
  private readonly barsIcon = ɵbars;
  private readonly xmarkIcon = ɵxmark;

  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  /**
   * The style of the TopNav main nav, which determines the applied styles. Can be either "basic" or "mirror".
   * If navigation links are present this input is ignored and the applied style will be determined based on the number of navigation links and the superheader input.
   */
  readonly mainNavStyle = input<'basic' | 'mirror'>();
  /**
   * The mode of the TopNav, which determines the behavior of the navigation. Can be either "sidenav" or "dropdown".
   */
  readonly mode = input<'sidenav' | 'dropdown'>('sidenav');
  /**
   * Indicates whether the navigation menu is expanded or collapsed. This is used to control the visibility of the sidenav menu when the TopNav is in "sidenav" mode on smaller screens. When set to true, the sidenav menu will be visible, and when set to false, it will be hidden.
   */
  readonly navExpanded = model(false);
  /**
   * When set to true, the superheader layout will be applied, which moves the navigation to a second line and applies the "mirror" style to it. When not provided, the superheader layout will be applied automatically when there are more than 5 navigation links and the screen size is large or bigger.
   */
  readonly superheader = input(undefined, { transform: booleanUndefinedAttribute });
  /**
   * When set to true, the toggle button will be always shown. Useful when the TopNav is used without any navigation links but the toggle button is still needed to access other content.
   * When not provided, the toggle button will be shown automatically when there are navigation links and the screen size is smaller than large.
   */
  readonly showToggle = input(false, { transform: booleanAttribute });

  private readonly navigationContainer = contentChild(DfTopNavNavigation);
  private readonly navElements = computed(() => this.navigationContainer()?.['childrenElements']?.() ?? []);
  private readonly navActions = contentChild(DfTopNavQuickActions);
  private readonly inAppContainer = signal(false);

  /**
   * Signal that indicates when the links need to be displayed in the topnav instead of the navbar.
   */
  private readonly displayLinksInNav = computed(() => this.isXl() || (this.appliedSuperheader() && this.isLg()));

  /**
   * The content of the sidenav, which is derived from the TopNav navigation elements.
   */
  private readonly sidenavContent = computed(() => {
    if (!this.inAppContainer()) {
      return [];
    }
    const topNavElements = this.navElements();
    if (!topNavElements.length) {
      return [];
    }
    // When the sidenav owns the full tree, mode and active branch changes must not reset its collapse state.
    const displayLinksInNav = this.displayLinksInNav();
    if (displayLinksInNav && this.mode() === 'dropdown') {
      return [];
    }
    const activeNavElement = displayLinksInNav ? topNavElements.find((el) => el.active()) : undefined;

    // In desktop mode, we don't show the sidenav when there are only links (so everything can be shown in the topnav) or the current root active item is a link
    if (
      displayLinksInNav &&
      (!topNavElements.some((el) => el instanceof DfTopNavNavigationItem) ||
        activeNavElement instanceof DfTopNavNavigationLink)
    ) {
      return [];
    }

    let navElements: readonly (DfTopNavNavigationItem | DfTopNavNavigationLink)[];

    if (activeNavElement instanceof DfTopNavNavigationItem) {
      navElements = (activeNavElement['childElements']() ?? []) as (DfTopNavNavigationItem | DfTopNavNavigationLink)[];
    } else {
      navElements = topNavElements as (DfTopNavNavigationItem | DfTopNavNavigationLink)[];
    }
    const mapNavElementToSideNavItem = (el: DfTopNavNavigationItem | DfTopNavNavigationLink): DfSideNavInputNode => {
      if (el instanceof DfTopNavNavigationLink) {
        return {
          label: el.label,
          icon: el.icon,
          linkPath: el['resolvedLink'],
          active: el['active'],
          external: el['externalLink'],
          routerLinkActiveOptions: el.routerLinkActiveOptions
        };
      } else {
        return {
          label: el.label,
          icon: el.icon,
          children: ((el['childElements']() ?? []) as (DfTopNavNavigationItem | DfTopNavNavigationLink)[]).map(
            mapNavElementToSideNavItem
          ),
          collapsed: true
        };
      }
    };
    return navElements.map(mapNavElementToSideNavItem);
  });

  // Responsive signals
  private readonly isSm = trackWindow('sm', true);
  private readonly isLg = trackWindow('lg', true);
  private readonly isXl = trackWindow('xl', true);

  private readonly aboveDrawerBackdrop = computed(() => this.inAppContainer() && this.isSm() && !this.isLg());

  private readonly appliedSuperheader = computed(() => this.superheader() ?? this.navElements().length > 5);

  private readonly mainNavAppliedStyle = computed(() => {
    if (this.navElements().length > 0) {
      return this.appliedSuperheader() ? 'basic' : 'mirror';
    } else {
      return this.mainNavStyle() ?? 'basic';
    }
  });

  constructor() {
    suppressInitialTransition();

    // The drawer and sidenav should never be opened together. Those two effects ensure that.
    effect(() => {
      if (this.navExpanded()) {
        const navActions = this.navActions();
        if (navActions) {
          navActions['menuExpanded'].set(false);
        }
      }
    });
    effect(() => {
      const navActions = this.navActions();
      if (navActions && navActions['menuExpanded']()) {
        this.navExpanded.set(false);
      }
    });
    // Warn in development mode if the level of nesting of the navigation items is more than 2, as this is not supported in the dropdown mode and will lead to unexpected behaviors.
    if (isDevMode()) {
      effect(() => {
        if (this.mode() !== 'dropdown') {
          return;
        }
        const isNestingLevelTooDeep = this.navElements().some(
          (el) =>
            el instanceof DfTopNavNavigationItem &&
            (el['childElements']() ?? []).some((child) => child instanceof DfTopNavNavigationItem)
        );
        if (isNestingLevelTooDeep) {
          console.warn(
            'DfTopNav: Navigation with a nesting level greater than 2 is not supported in dropdown mode and may lead to unexpected behaviors.'
          );
        }
      });
    }
  }
}
