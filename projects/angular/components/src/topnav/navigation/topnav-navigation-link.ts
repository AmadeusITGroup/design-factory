import { Component, computed, input, signal } from '@angular/core';
import { IsActiveMatchOptions, RouterLink, RouterLinkActive } from '@angular/router';
import {
  DF_TOPNAV_NAVIGATION_ELEMENT,
  DfTopNavNavigationElement,
  useDfTopNavNavigationElementStyles
} from './topnav-navigation-element';
/**
 * @import { DfTopNavNavigation } from '@design-factory/angular/topnav';
 */

/**
 * The TopNav navigation item component, used to display a navigation link in the TopNav.
 *
 * It should be used inside a {@link DfTopNavNavigation} component.
 * @since 21.1
 */
@Component({
  selector: 'df-topnav-navigation-link',
  template: `
    @if (externalLink()) {
      <a class="df-topnav-navigation-link" [attr.href]="href()" target="_blank">
        <span [attr.data-text]="label()">{{ label() }}</span>
      </a>
    } @else {
      <a
        class="df-topnav-navigation-link"
        [routerLink]="routerLink()"
        routerLinkActive="df-topnav-navigation-link-active"
        [routerLinkActiveOptions]="routerLinkActiveOptions()"
        ariaCurrentWhenActive="page"
        [attr.data-text]="label()"
        (isActiveChange)="_active.set($event)"
      >
        <span [attr.data-text]="label()">{{ label() }}</span>
      </a>
    }
  `,
  host: {
    role: 'listitem',
    '[style.display]': '"contents"'
  },
  imports: [RouterLink, RouterLinkActive],
  providers: [{ provide: DF_TOPNAV_NAVIGATION_ELEMENT, useExisting: DfTopNavNavigationLink }]
})
export class DfTopNavNavigationLink extends DfTopNavNavigationElement {
  /**
   * The label of the navigation link, which will be displayed as the link text.
   */
  readonly label = input.required<string>();
  /**
   * The external href of the navigation link, which will be used as the link target. Use {@link routerLink} for internal links.
   */
  readonly href = input<string>();
  /**
   * The internal router link of the navigation link, which will be used as the link target. Use {@link href} for external links.
   */
  readonly routerLink = input<string>();

  /**
   * The icon of the navigation link, as a css class.
   * It will be passed to the SideNav link when the topnav is used inside an application container.
   *
   * @since 23.0
   */
  readonly icon = input('');

  private readonly resolvedLink = computed(() => this.routerLink() ?? this.href()!);
  private readonly externalLink = computed(() => !!this.href());

  /**
   * The options to determine when the link is active based on the Router state. It can be either an object of type IsActiveMatchOptions or an object with an "exact" boolean property. When not provided, it defaults to { exact: false }.
   */
  readonly routerLinkActiveOptions = input<IsActiveMatchOptions | { exact: boolean }>({ exact: false });

  private readonly _active = signal(false);
  /**
   * Indicates if the link is currently active based on the Router state.
   */
  readonly active = this._active.asReadonly();

  constructor() {
    super();
    useDfTopNavNavigationElementStyles();
  }
}
