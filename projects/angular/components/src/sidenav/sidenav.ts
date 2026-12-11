import { createNavManager } from '@design-factory/core/services/navManager';
import type { NavManagerItemConfig } from '@design-factory/core/services/navManager';
import { suppressInitialTransition, useDirectiveForHost } from '@design-factory/angular/internals';
import { trackWindow } from '@design-factory/angular/breakpoints';
import { isPlatformBrowser } from '@angular/common';
import {
  AfterContentInit,
  afterNextRender,
  afterRenderEffect,
  booleanAttribute,
  Component,
  computed,
  contentChildren,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  linkedSignal,
  PLATFORM_ID,
  Signal,
  signal,
  untracked,
  viewChild,
  ViewEncapsulation
} from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { DfDrawer } from '@design-factory/angular/drawer';
import { DfIcon, ɵmagnifyingGlass, ɵarrowRightToLine, ɵarrowLeftToLine } from '@design-factory/angular/icon';
import { DfSidenavItemComponent } from './sidenav-item/sidenav-item.component';
import { DfSidenavLinkComponent } from './sidenav-link/sidenav-link.component';
import { DfIconButton } from '@design-factory/angular/button';
import { DfInputGroup, DfInput, DfInputClear } from '@design-factory/angular/input';

/**
 * Utility method to check if the user agent is a mobile device
 *
 * @param userAgent - The user agent string to check
 * @returns `true` if the user agent corresponds to a mobile device, `false` otherwise
 */
function isMobileUserAgent(userAgent: string): boolean {
  return /mobile|android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
}

/**
 * SideNav is a component to provide navigation feature with a panel on the side of your page
 * @since 21.0.0
 */
@Component({
  selector: 'df-sidenav',
  template: `
    <df-drawer
      #drawer
      position="inline-start"
      [className]="isSmallScreen() ? 'df-sidenav-mobile-drawer' : ''"
      [visible]="!_isMinimized()"
      (visibleChange)="visibleChangeHandler($event)"
      (minimizedChange)="onMinimizedChange($event)"
      (resizingChange)="resizingChangeHandler($event)"
      [bodyScroll]="true"
      [backdrop]="backdrop()"
      [keepInDom]="true"
      [(size)]="width"
      [container]="isSmallScreen() ? null : hostRef.nativeElement"
      [resizable]="resizable() && !isSmallScreen()"
      [focusOnInit]="false"
      [configuration]="isLargeUpScreen() || (isMediumScreen() && !collapsible()) ? 'inline' : 'overlay'"
      [animated]="false"
      [backdropAnimated]="true"
    >
      <nav class="df-sidenav-container">
        @if (searchable()) {
          <div class="df-sidenav-header" [class.df-sidenav-header-minimized]="_isMinimized()">
            @if (_isMinimized()) {
              <button
                dfIconButton
                appearance="outline"
                variant="neutral"
                class="df-sidenav-search-minimized"
                [icon]="searchIcon"
                [class.df-sidenav-search-minimized-no-icons]="!contentHasIcons()"
                (click)="focusSearch()"
                i18n-aria-label="@@df.sidenav.search.ariaLabel"
                aria-label="Search"
              ></button>
            } @else {
              <df-input-group>
                <df-icon [icon]="searchIcon" />
                <input
                  type="search"
                  dfInput
                  i18n-placeholder="@@df.sidenav.search.placeholder"
                  placeholder="Search"
                  i18n-aria-label="@@df.sidenav.search.ariaLabel"
                  aria-label="Search"
                  [formField]="searchTermFormField"
                  #textInput
                  autocomplete="off"
                />
                <df-input-clear />
              </df-input-group>
            }
          </div>
        }

        <div role="list" class="df-sidenav-body" #scrollableContainer>
          <ng-content />
        </div>
        @if (collapsible() && !isSmallScreen()) {
          <div class="df-sidenav-footer">
            <button
              dfIconButton
              class="df-sidenav-toggle-minimized"
              [icon]="isMinimized() ? arrowRightToLineIcon : arrowLeftToLineIcon"
              appearance="outline"
              (click)="toggleMinimize()"
              i18n-aria-label="@@df.sidenav.toggleMinimize.ariaLabel"
              aria-label="Toggle minimized sidenav"
            ></button>
          </div>
        }
      </nav>
    </df-drawer>
  `,
  imports: [FormField, DfDrawer, DfIcon, DfIconButton, DfInputGroup, DfInput, DfInputClear],
  styles: "@use '@design-factory/components-styles/sidenav';",
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'df-sidenav',
    '[class.df-sidenav-lg]': 'isLargeUpScreen()',
    '[class.df-sidenav-withicon]': 'contentHasIcons()',
    '[class.df-hidden]': '!isLargeUpScreen() && _isMinimized()',
    '[class.df-sidenav-drawer]': 'isMediumScreen() && !_isMinimized()',
    '[class.df-sidenav-minimized]': 'isMinimized()'
  }
})
export class DfSidenavComponent implements AfterContentInit {
  private readonly searchIcon = ɵmagnifyingGlass;
  private readonly arrowRightToLineIcon = ɵarrowRightToLine;
  private readonly arrowLeftToLineIcon = ɵarrowLeftToLine;

  /**
   * Flag whether the sidenav includes a search input
   * @defaultValue `true`
   */
  readonly searchable = input(true, { transform: booleanAttribute });
  /**
   * Flag whether the sidenav should be resizable
   * @defaultValue `true`
   */
  readonly resizable = input(true, { transform: booleanAttribute });
  /**
   * Flag whether the sidenav should have the collapse button
   * @defaultValue `true`
   */
  readonly collapsible = input(true, { transform: booleanAttribute });
  /**
   * Flag to enable the mobile sidenav display of the items.
   * @defaultValue `true`
   */
  readonly enableMobile = input(true, { transform: booleanAttribute });
  /**
   * Flag to preserve the initial collapsed state instead of collapsing items outside the active link paths.
   * Applies on both server and browser, independently of desktop auto-scroll.
   *
   * @since 23.0.0
   * @defaultValue `false`
   */
  readonly disableInitialAutoCollapse = input(false, { transform: booleanAttribute });
  /**
   * Flag to disable the automatic scroll to active link on desktop when the sidenav is initialized.
   *
   * @since 21.1.0
   */
  readonly disableInitialDesktopAutoScroll = input(false, { transform: booleanAttribute });

  private readonly _isMinimized = linkedSignal(() => {
    // in mobile devices, the default value is true (hiding the drawer) and does not track changes to the screen size
    if (this.isMobileDevice()) {
      return true;
    }
    // in desktop, we track the large screen signal in order to reset the minimized state
    // it allows resizing the window and have a more user-friendly behavior
    return !this.isLargeUpScreen() && this.collapsible();
  });

  /**
   * Flag to indicate if the sidenav is minimized
   */
  readonly isMinimized = computed(() => this._isMinimized());

  private readonly hostRef = inject(ElementRef<HTMLElement>);

  private readonly scrollableContainer = viewChild.required<ElementRef<HTMLElement>>('scrollableContainer');

  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly isMobileDevice = computed(() => {
    if (this.isBrowser) {
      return this.enableMobile() && isMobileUserAgent(navigator.userAgent);
    } else {
      // SSR: try to get request if available
      try {
        const request = inject(Request, { optional: true });
        if (request && 'headers' in request) {
          const userAgent = request.headers.get('user-agent') || '';
          return this.enableMobile() && isMobileUserAgent(userAgent);
        }
      } catch {
        // Request token not available or not in SSR context
      }
      return false;
    }
  });

  private readonly searchInput = viewChild<DfInput>('textInput');
  // Query all links to find active ones
  private readonly allLinks = contentChildren(DfSidenavLinkComponent, { descendants: true });
  private readonly allItems = contentChildren(DfSidenavItemComponent, { descendants: true });

  private readonly width = signal(null as number | null);
  private savedWidth: number | null = null;

  private readonly searchTerm = signal('');
  private readonly searchTermFormField = form(this.searchTerm);

  // Mobile navigation stack - tracks which item's children are currently displayed
  // Using component references instead of labels for uniqueness
  private readonly mobileNavigationStack = signal<(DfSidenavItemComponent | null | undefined)[]>([]);
  private readonly currentMobilePanel: Signal<DfSidenavItemComponent | null | undefined> = computed(() => {
    const stack = this.mobileNavigationStack();
    return stack.length > 0 ? stack[stack.length - 1] : null;
  });

  private readonly isSm = trackWindow('sm', true);
  private readonly isLg = trackWindow('lg', true);
  private readonly isSmallScreen = computed(() => !this.isSm());
  private readonly isMediumScreen = computed(() => this.isSm() && !this.isLg());
  private readonly isLargeUpScreen = computed(() => this.isLg());

  private readonly backdrop = computed(() => this.isMediumScreen());

  private readonly navManager = createNavManager();

  private readonly navManagerConfig: NavManagerItemConfig = {
    selector: (node) => node.querySelectorAll<HTMLElement>('input, button, a'),
    keys: {
      Home: this.navManager.focusFirst,
      End: this.navManager.focusLast
    }
  };

  private readonly injector = inject(Injector);

  // internal flag to allow mobile screen navigation to non-active item when minimized
  private readonly skipActiveItemNavigation = linkedSignal(() => {
    this.isMinimized();
    return false;
  });

  constructor() {
    suppressInitialTransition();
    useDirectiveForHost(this.navManager.directive, this.navManagerConfig);
    afterRenderEffect(() => {
      if (this.isBrowser) {
        if (this.isMobileDevice() && !this._isMinimized() && !this.skipActiveItemNavigation()) {
          // Delay to ensure DOM and contentChildren queries are ready
          this.navigateToActiveItem();
        }

        // Keep track of the screen size changes to reset width
        if (this.isMediumScreen() || this.isSmallScreen() || this.isLargeUpScreen()) {
          this.width.set(null);
        }
      }
    });
  }

  ngAfterContentInit() {
    if (!this.disableInitialAutoCollapse()) {
      this.initializeCollapsedItems();
    }
    if (!this.disableInitialDesktopAutoScroll() && !this.isMobileDevice() && this.isBrowser && this.isLargeUpScreen()) {
      this.scrollToInitialActiveLink();
    }
  }

  private initializeCollapsedItems() {
    const effectRef = effect(
      () => {
        const activeLinks = this.allLinks().filter((link) =>
          (link['desktopInstance']() ?? link['mobileInstance']())?.isActiveLink()
        );
        if (activeLinks.length) {
          untracked(() => {
            this.allItems().forEach((item) => item.collapsed.set(true));
            for (const link of activeLinks) {
              let currentParent = link['parentWrapper'];
              while (currentParent) {
                currentParent.collapsed.set(false);
                currentParent = currentParent['parentWrapper'];
              }
            }
          });
          effectRef.destroy();
        }
      },
      { injector: this.injector }
    );
  }

  private scrollToInitialActiveLink() {
    const effectRef = effect(
      () => {
        // Find the first active link
        const activeLink = this.allLinks()
          .find((link) => link['desktopInstance']()?.isActiveLink())
          ?.['desktopInstance']?.();
        if (activeLink) {
          untracked(() => {
            // We need a render to make sure the getBoundingClientRect calls will be correct AFTER the collapse of the items.
            afterNextRender(
              {
                read: () => {
                  const anchorElement = activeLink['anchor']().nativeElement;
                  const containerElement = this.scrollableContainer().nativeElement;
                  const heightPx =
                    anchorElement.getBoundingClientRect().top +
                    anchorElement.clientHeight / 2 -
                    containerElement.getBoundingClientRect().top -
                    containerElement.clientHeight / 3;
                  containerElement.scrollTo({ top: heightPx, behavior: 'instant' });
                  effectRef.destroy();
                }
              },
              { injector: this.injector }
            );
          });
        }
      },
      { injector: this.injector }
    );
  }

  /**
   * Toggles the minimized state of the sidenav
   *
   * @param minimized - Optional parameter to explicitly set the minimized state
   *
   */
  toggleMinimize(minimized = !this._isMinimized()) {
    if (minimized) {
      this.savedWidth = this.width();
      this.width.set(0);
      // reset mobile navigation stack to show root level icons (if any)
      this.mobileNavigationStack.set([]);
    } else {
      this.width.set(this.savedWidth);
    }
    this._isMinimized.set(minimized);
  }

  /**
   * Handles visibility changes of the sidenav component to handle the component state accordingly.
   *
   * @param isVisible - Boolean indicating whether the sidenav is currently visible
   */
  visibleChangeHandler(isVisible: boolean) {
    if (!isVisible) {
      // reset mobile navigation stack to show root level icons (if any)
      this.mobileNavigationStack.set([]);
      this.width.set(0);
    }
    this._isMinimized.set(!isVisible);
  }

  /**
   * Handles changes when the sidenav is resized, to handle the state accordingly.
   *
   * @param isResizing - Whether the sidenav is currently being resized
   */
  resizingChangeHandler(isResizing: boolean) {
    if (isResizing) {
      this._isMinimized.set(false);
    } else {
      if (this._isMinimized()) {
        this.width.set(0);
      } else {
        this.savedWidth = this.width();
      }
    }
  }

  protected onMinimizedChange(isMinimized: boolean) {
    if (isMinimized) {
      this.mobileNavigationStack.set([]);
    }
    this._isMinimized.set(isMinimized);
  }

  // utility to transfer focus from the button when minimized to the search input when uncollapsed
  protected focusSearch() {
    this.toggleMinimize(false);
    setTimeout(() => {
      this.searchInput()?.focus();
    });
  }

  /**
   * Method to add the given item to the mobile navigation stack
   * @param itemRef item to be added to the navigation stack
   */
  navigateToChildren(itemRef: DfSidenavItemComponent | null | undefined) {
    if (this.isMinimized()) {
      this.toggleMinimize(false);
      this.skipActiveItemNavigation.set(true);
    }
    const stack = this.mobileNavigationStack();
    this.mobileNavigationStack.set([...stack, itemRef]);
  }

  /**
   * Method to navigate back in the mobile navigation stack
   */
  navigateBack() {
    const stack = this.mobileNavigationStack();
    if (stack.length > 0) {
      this.mobileNavigationStack.set(stack.slice(0, -1));
    }
  }

  /**
   * Navigates to the active item in the sidenav
   * Expands parent items (desktop) and sets up mobile navigation stack
   */
  private navigateToActiveItem() {
    if (!this.isBrowser) {
      return;
    }

    // Find the first active link
    const activeLink = this.allLinks()
      .find((link) => link['mobileInstance']()?.isActiveLink())
      ?.['mobileInstance']();
    if (activeLink && activeLink['parentItem']) {
      // Build the path from root to the active link's parent (inclusive)
      const navigationPath: DfSidenavItemComponent[] = [];
      let current: DfSidenavItemComponent | null = activeLink['parentItem'];
      while (current) {
        navigationPath.unshift(current); // Add to beginning to build path from root
        current = current['parentWrapper'];
      }
      this.mobileNavigationStack.set(navigationPath);
    } else if (activeLink && !activeLink['parentItem']) {
      // Clear navigation stack to show root level
      this.mobileNavigationStack.set([]);
    }
  }

  private readonly contentHasIcons = computed(
    () =>
      this.allItems().some((item) => item['wrapperHasIconContent']()) ||
      this.allLinks().some((link) => link['wrapperHasIconContent']())
  );
}
