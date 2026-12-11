import { NgTemplateOutlet } from '@angular/common';
import { booleanAttribute, Component, computed, contentChild, inject, input, viewChild } from '@angular/core';
import { IsActiveMatchOptions } from '@angular/router';
import { DfSidenavComponent } from '../sidenav';
import { DfSidenavIconDirective } from '../sidenav-icon.directive';
import { DfSidenavItemComponent } from '../sidenav-item/sidenav-item.component';
import { DfSidenavLinkDesktopComponent } from './sidenav-link-desktop.component';
import { DfSidenavLinkMobileComponent } from './sidenav-link-mobile.component';
import { booleanUndefinedAttribute } from '@design-factory/angular/internals';

/**
 * Controls how a SideNav link navigates.
 *
 * - `router`: uses Angular Router navigation and router-derived active state.
 * - `href`: uses a native same-tab anchor and requires explicit active state when needed.
 * - `external`: uses a native new-tab anchor with the external-link affordance.
 */
export type DfSidenavLinkMode = 'router' | 'href' | 'external';

/**
 * Sidenav link that can be used inside <df-sidenav-item> or directly inside the <df-sidenav>
 * @since 21.0.0
 */
@Component({
  selector: 'df-sidenav-link',
  template: `
    <ng-template #iconSlot>
      <ng-content select="[dfSidenavIcon]" />
    </ng-template>
    <ng-template #defaultContent>
      <ng-content />
    </ng-template>

    @if (sidenav['isMobileDevice']()) {
      <df-sidenav-link-mobile
        [linkPath]="linkPath()"
        [label]="label()"
        [icon]="icon()"
        [linkMode]="linkMode()"
        [external]="external()"
        [active]="active()"
        [wrapperHasIconContent]="wrapperHasIconContent()"
        [routerLinkActiveOptions]="routerLinkActiveOptions()"
      >
        <ng-container [ngTemplateOutlet]="iconSlot" ngProjectAs="[dfSidenavIcon]" />
        <ng-container [ngTemplateOutlet]="defaultContent" />
      </df-sidenav-link-mobile>
    } @else {
      <df-sidenav-link-desktop
        [linkPath]="linkPath()"
        [label]="label()"
        [icon]="icon()"
        [linkMode]="linkMode()"
        [external]="external()"
        [active]="active()"
        [wrapperHasIconContent]="wrapperHasIconContent()"
        [routerLinkActiveOptions]="routerLinkActiveOptions()"
      >
        <ng-container [ngTemplateOutlet]="iconSlot" ngProjectAs="[dfSidenavIcon]" />
        <ng-container [ngTemplateOutlet]="defaultContent" />
      </df-sidenav-link-desktop>
    }
  `,
  imports: [DfSidenavLinkDesktopComponent, DfSidenavLinkMobileComponent, NgTemplateOutlet],
  host: {
    role: 'listitem',
    style: 'display: block;',
    '[class.df-sidenav-mobile]': "sidenav['isMobileDevice']()"
  }
})
export class DfSidenavLinkComponent {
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
   * Controls whether the link uses Angular Router navigation, a native same-tab anchor, or an external anchor.
   * Ignored when external is true.
   * @defaultValue `router`
   */
  readonly linkMode = input<DfSidenavLinkMode>();
  /**
   * Forces this link to render as an external plain anchor (`href` + `target="_blank"`).
   * Takes precedence over linkMode for backwards compatibility.
   * @default false
   */
  readonly external = input(false, { transform: booleanAttribute });
  /**
   * Options used to determine when a router-mode link is active.
   * Ignored for href and external links.
   */
  readonly routerLinkActiveOptions = input<IsActiveMatchOptions | { exact: boolean }>({ exact: false });
  /**
   * Explicitly sets the active state of the link.
   * When undefined, router-mode links derive activity from Angular Router; href and external links are inactive.
   */
  readonly active = input(undefined, { transform: booleanUndefinedAttribute });
  /**
   * The parent wrapper item component (if any)
   */
  private readonly parentWrapper = inject(DfSidenavItemComponent, {
    optional: true,
    skipSelf: true
  });
  /**
   * Reference to the desktop link component instance
   */
  private readonly desktopInstance = viewChild(DfSidenavLinkDesktopComponent);
  /**
   * Reference to the mobile link component instance
   */
  private readonly mobileInstance = viewChild(DfSidenavLinkMobileComponent);

  private readonly iconContentQuery = contentChild(DfSidenavIconDirective);
  private readonly wrapperHasIconContent = computed(() => this.icon() !== '' || this.iconContentQuery() !== undefined);
  private readonly sidenav = inject(DfSidenavComponent);
}
