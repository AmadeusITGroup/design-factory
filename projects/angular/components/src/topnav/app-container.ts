import {
  AfterContentInit,
  booleanAttribute,
  Component,
  computed,
  contentChild,
  effect,
  ElementRef,
  input,
  untracked,
  viewChild,
  ViewEncapsulation
} from '@angular/core';
import { DfTopNav } from './topnav';
import { DfSidenavInput } from '@design-factory/angular/sidenav';

/**
 * AppContainer is a simple wrapper component that provides a consistent layout for applications using the {@link DfTopNav} component.
 *
 * It ensures that the content of the application is displayed correctly below the {@link DfTopNav} and can be used to apply common styles or layout properties to the entire application.
 *
 * See {@link https://design-factory.amadeus.net/components/topnav|Design Factory documentation} for details and examples.
 * @since 21.1
 */
@Component({
  selector: 'df-app-container',
  template: `
    <ng-content select="df-topnav" />
    <ng-content select="df-env-banner" />
    <div class="df-app-container-content" #drawerContainerActions>
      @if (sidenavContent().length) {
        <!-- Responsive navigation items can differ between server rendering and client startup. -->
        <df-sidenav-input
          ngSkipHydration
          [className]="'df-sidenav-light-sky'"
          [items]="sidenavContent()"
          [searchable]="searchableSidenav()"
          [resizable]="false"
          [disableInitialAutoCollapse]="disableInitialAutoCollapse()"
          [disableInitialDesktopAutoScroll]="disableInitialDesktopAutoScroll()"
        />
      }
      <ng-content select="main" />
    </div>
  `,
  host: {
    class: 'df-app-container'
  },
  styles: "@use '@design-factory/components-styles/topnav/app-container';",
  encapsulation: ViewEncapsulation.None,
  imports: [DfSidenavInput]
})
export class DfAppContainer implements AfterContentInit {
  private readonly topnav = contentChild.required(DfTopNav);
  private readonly sidenav = viewChild(DfSidenavInput);

  private readonly sidenavContent = computed(() => this.topnav()['sidenavContent']() ?? []);
  private readonly drawerContainerActions = viewChild.required<ElementRef<HTMLElement>>('drawerContainerActions');

  /**
   * Flag to preserve the initial collapsed state instead of collapsing items outside the active link paths.
   * Applies on both server and browser, independently of desktop auto-scroll.
   *
   * @since 23.0
   * @default false
   */
  readonly disableInitialAutoCollapse = input(false, { transform: booleanAttribute });

  /**
   * Flag to disable the automatic scroll to active link on desktop when the sidenav is initialized.
   *
   * @since 23.0
   * @default false
   */
  readonly disableInitialDesktopAutoScroll = input(false, { transform: booleanAttribute });

  /**
   * Flag to enable the searchable functionality in the sidenav.
   *
   * @since 23.0
   * @default false
   */
  readonly searchableSidenav = input(false, { transform: booleanAttribute });

  constructor() {
    // Sync the state of the sidenav with the topnav on initialization and whenever the state of the sidenav changes
    effect(() => {
      this.topnav().navExpanded.set(!this.sidenav()?.isMinimized());
    });
    effect(() => {
      const topnavExpanded = this.topnav().navExpanded();
      const sidenav = this.sidenav();
      let sidenavMinimized = false;
      untracked(() => {
        sidenavMinimized = sidenav?.isMinimized() ?? false;
      });
      // we need this condition to make sure to not call toggleMinimize when the drawer has not rendered yet (issue with the drawer toggleMinimze)
      if (topnavExpanded === sidenavMinimized) {
        sidenav?.toggleMinimize(!topnavExpanded);
      }
    });
  }

  ngAfterContentInit() {
    this.topnav()['inAppContainer'].set(true);
  }
}
