import { booleanAttribute, Component, computed, input, Signal, viewChild, ViewEncapsulation } from '@angular/core';
import { IsActiveMatchOptions } from '@angular/router';
import { DfSidenavComponent } from './sidenav';
import { DfSidenavItemComponent } from './sidenav-item/sidenav-item.component';
import { DfSidenavLinkComponent, type DfSidenavLinkMode } from './sidenav-link/sidenav-link.component';

/**
 * Defines the structure of the navigation items used to build the sidenav menu.
 */
export type DfSideNavItem = {
  label: string | Signal<string>;
  icon?: string | Signal<string>;
  collapsed?: boolean | Signal<boolean>;
  children: (DfSideNavItem | DfSideNavLink)[];
};
/**
 * Defines the structure of the navigation links used to build the sidenav menu.
 */
export type DfSideNavLink = {
  label: string | Signal<string>;
  icon?: string | Signal<string>;
  linkPath: string | Signal<string>;
  active?: boolean | Signal<boolean>;
  linkMode?: DfSidenavLinkMode | Signal<DfSidenavLinkMode>;
  external?: boolean | Signal<boolean>;
  routerLinkActiveOptions?:
    IsActiveMatchOptions | { exact: boolean } | Signal<IsActiveMatchOptions | { exact: boolean }>;
};

/**
 * Public input node accepted by {@link DfSidenavInput}.
 */
export type DfSideNavInputNode = DfSideNavItem | DfSideNavLink;

// Warning: I am deeply sorry for the pyramid of doom that is the nested for loops in the template, but I could not find a better way to render the nested sidenav items and keep sidenav items contentChild queries working.

/**
 * A wrapper of the {@link DfSidenavComponent} driven by a data array provided as an input.
 * All inputs are forwarded to the underlying {@link DfSidenavComponent}.
 *
 * @since 22.0
 */
@Component({
  selector: 'df-sidenav-input',
  encapsulation: ViewEncapsulation.None,
  imports: [DfSidenavComponent, DfSidenavItemComponent, DfSidenavLinkComponent],
  template: `
    <df-sidenav
      [class]="className()"
      [searchable]="searchable()"
      [resizable]="resizable()"
      [collapsible]="collapsible()"
      [enableMobile]="enableMobile()"
      [disableInitialAutoCollapse]="disableInitialAutoCollapse()"
      [disableInitialDesktopAutoScroll]="disableInitialDesktopAutoScroll()"
    >
      @for (element1 of items(); track element1.label) {
        @if (isSideItem(element1)) {
          <df-sidenav-item
            [label]="callSignalOrRead(element1.label)!"
            [icon]="callSignalOrRead(element1.icon) || ''"
            [collapsed]="callSignalOrRead(element1.collapsed) ?? false"
            (collapsedChange)="element1.collapsed = $event"
          >
            @for (element2 of element1.children; track element2.label) {
              @if (isSideItem(element2)) {
                <df-sidenav-item
                  [label]="callSignalOrRead(element2.label)!"
                  [icon]="callSignalOrRead(element2.icon) || ''"
                  [collapsed]="callSignalOrRead(element2.collapsed) ?? false"
                  (collapsedChange)="element2.collapsed = $event"
                >
                  @for (element3 of element2.children; track element3.label) {
                    @if (isSideItem(element3)) {
                      <df-sidenav-item
                        [label]="callSignalOrRead(element3.label)!"
                        [icon]="callSignalOrRead(element3.icon) || ''"
                        [collapsed]="callSignalOrRead(element3.collapsed) ?? false"
                        (collapsedChange)="element3.collapsed = $event"
                      >
                        @for (element4 of element3.children; track element4.label) {
                          @if (!isSideItem(element4)) {
                            <df-sidenav-link
                              [label]="callSignalOrRead(element4.label)!"
                              [icon]="callSignalOrRead(element4.icon) || ''"
                              [linkPath]="callSignalOrRead(element4.linkPath)!"
                              [linkMode]="callSignalOrRead(element4.linkMode)"
                              [external]="callSignalOrRead(element4.external)"
                              [active]="callSignalOrRead(element4.active)"
                              [routerLinkActiveOptions]="
                                callSignalOrRead(element4.routerLinkActiveOptions) || { exact: false }
                              "
                            />
                          }
                        }
                      </df-sidenav-item>
                    } @else {
                      <df-sidenav-link
                        [label]="callSignalOrRead(element3.label)!"
                        [icon]="callSignalOrRead(element3.icon) || ''"
                        [linkPath]="callSignalOrRead(element3.linkPath)!"
                        [linkMode]="callSignalOrRead(element3.linkMode)"
                        [external]="callSignalOrRead(element3.external)"
                        [active]="callSignalOrRead(element3.active)"
                        [routerLinkActiveOptions]="
                          callSignalOrRead(element3.routerLinkActiveOptions) || { exact: false }
                        "
                      />
                    }
                  }
                </df-sidenav-item>
              } @else {
                <df-sidenav-link
                  [label]="callSignalOrRead(element2.label)!"
                  [icon]="callSignalOrRead(element2.icon) || ''"
                  [linkPath]="callSignalOrRead(element2.linkPath)!"
                  [linkMode]="callSignalOrRead(element2.linkMode)"
                  [external]="callSignalOrRead(element2.external)"
                  [active]="callSignalOrRead(element2.active)"
                  [routerLinkActiveOptions]="callSignalOrRead(element2.routerLinkActiveOptions) || { exact: false }"
                />
              }
            }
          </df-sidenav-item>
        } @else {
          <df-sidenav-link
            [label]="callSignalOrRead(element1.label)!"
            [icon]="callSignalOrRead(element1.icon) || ''"
            [linkPath]="callSignalOrRead(element1.linkPath)!"
            [linkMode]="callSignalOrRead(element1.linkMode)"
            [external]="callSignalOrRead(element1.external)"
            [active]="callSignalOrRead(element1.active)"
            [routerLinkActiveOptions]="callSignalOrRead(element1.routerLinkActiveOptions) || { exact: false }"
          />
        }
      }
    </df-sidenav>
  `,
  styles: `
    df-sidenav-input:has(.df-sidenav-drawer) {
      display: block;
      width: 0;
    }
  `
})
export class DfSidenavInput {
  /**
   * Navigation items to render in the sidenav.
   */
  readonly items = input<DfSideNavInputNode[]>([]);

  /**
   * Class name applied to the underlying {@link DfSidenavComponent} host element.
   * @default ''
   */
  readonly className = input('');

  /**
   * Flag whether the sidenav includes a search input.
   * @default false
   */
  readonly searchable = input(false, { transform: booleanAttribute });

  /**
   * Flag whether the sidenav should be resizable.
   * @default false
   */
  readonly resizable = input(false, { transform: booleanAttribute });

  /**
   * Flag whether the sidenav should have the collapse button.
   * @default true
   */
  readonly collapsible = input(true, { transform: booleanAttribute });

  /**
   * Flag to enable the mobile sidenav display of the items.
   * @default true
   */
  readonly enableMobile = input(true, { transform: booleanAttribute });

  /**
   * Flag to preserve the initial collapsed state instead of collapsing items outside the active link paths.
   * Applies on both server and browser, independently of desktop auto-scroll.
   *
   * @since 23.0.0
   * @default false
   */
  readonly disableInitialAutoCollapse = input(false, { transform: booleanAttribute });

  /**
   * Flag to disable the automatic scroll to active link on desktop when the sidenav is initialized.
   *
   * @default false
   */
  readonly disableInitialDesktopAutoScroll = input(false, { transform: booleanAttribute });

  private readonly _sidenav = viewChild.required(DfSidenavComponent);

  /**
   * Whether the sidenav is currently minimized.
   */
  readonly isMinimized = computed(() => this._sidenav().isMinimized() ?? false);

  private callSignalOrRead<T>(value?: T | Signal<T>): T | undefined {
    if (value && typeof value === 'function') {
      return (value as Signal<T>)();
    }
    return value;
  }

  /**
   * Toggle or set the minimized state of the sidenav.
   */
  toggleMinimize(minimized?: boolean): void {
    this._sidenav().toggleMinimize(minimized);
  }

  protected isSideItem(item: DfSideNavItem | DfSideNavLink): item is DfSideNavItem {
    return 'children' in item;
  }
}
