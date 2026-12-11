import { Component, computed, contentChildren, effect, ElementRef, inject, input } from '@angular/core';
import {
  DF_TOPNAV_NAVIGATION_ELEMENT,
  DfTopNavNavigationElement,
  useDfTopNavNavigationElementStyles
} from './topnav-navigation-element';
import { DfTopNavNavigationLink } from './topnav-navigation-link';
import { RouterLink } from '@angular/router';
import { DfTopNav } from '../topnav';
/**
 * @import { DfTopNavNavigation } from '@design-factory/angular/topnav';
 */
import { DfIcon, ɵchevronDown, ɵchevronUp } from '@design-factory/angular/icon';
import { DfDropdown, DfDropdownItemLink } from '@design-factory/angular/dropdown';

/**
 * The dropdown toggle does not use dfButton styles and requires to be recoded...
 *
 * @internal
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'button[dfTopNavNavigationItemDropdownToggle]',
  imports: [DfIcon],
  template: `
    <ng-content />
    <df-icon [icon]="dropdown().isOpen() ? chevronUpIcon : chevronDownIcon" />
  `
})
export class DfTopNavNavigationItemDropdownToggle {
  private readonly chevronDownIcon = ɵchevronDown;
  private readonly chevronUpIcon = ɵchevronUp;

  /**
   * The dropdown instance controlled by this toggle element.
   *
   * Pass the referenced {@link DfDropdown} instance to connect the host button to its menu.
   */
  readonly dropdown = input.required<DfDropdown>({ alias: 'dfTopNavNavigationItemDropdownToggle' });

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    effect(() => {
      this.dropdown()['toggleElement'].set(element);
    });
  }
}

/**
 * The TopNav navigation item component, used to display a navigation link in the TopNav which can have child navigation links.
 *
 * It should be used inside a {@link DfTopNavNavigation} component.
 * @since 21.1
 */
@Component({
  selector: 'df-topnav-navigation-item',
  template: `
    @if (dropdownMode()) {
      <button
        [dfTopNavNavigationItemDropdownToggle]="dropdown"
        type="button"
        class="df-topnav-navigation-link"
        [class.df-topnav-navigation-link-active]="active()"
      >
        <span [attr.data-text]="label()">{{ label() }}</span>
      </button>
      <df-dropdown #dropdown placement="bottom-start">
        <div role="list">
          @for (childLink of rootChildLinks(); track childLink) {
            <div role="listitem">
              @if (childLink.href()) {
                <a dfDropdownItem [attr.href]="childLink.href()" target="_blank">
                  <span>{{ childLink.label() }}</span>
                </a>
              } @else {
                <a
                  dfDropdownItem
                  [routerLink]="childLink.routerLink()!"
                  [active]="childLink.active()"
                  [attr.aria-current]="childLink.active() ? 'page' : null"
                >
                  {{ childLink.label() }}
                </a>
              }
            </div>
          }
        </div>
      </df-dropdown>
    } @else {
      <a
        class="df-topnav-navigation-link"
        [routerLink]="routerLink()"
        [class.df-topnav-navigation-link-active]="active()"
        [attr.aria-current]="active() ? 'page' : null"
      >
        <span [attr.data-text]="label()">{{ label() }}</span>
      </a>
    }
  `,
  host: {
    '[style.display]': '"contents"',
    role: 'listitem'
  },
  imports: [RouterLink, DfDropdown, DfDropdownItemLink, DfTopNavNavigationItemDropdownToggle],
  providers: [{ provide: DF_TOPNAV_NAVIGATION_ELEMENT, useExisting: DfTopNavNavigationItem }]
})
export class DfTopNavNavigationItem extends DfTopNavNavigationElement {
  /**
   * The label of the navigation item, which will be displayed as the link text.
   */
  readonly label = input.required<string>();
  /**
   * The routerLink of the navigation item, which will be used as the link target. It should be an internal route.
   */
  readonly routerLink = input.required<string>();

  /**
   * The icon of the navigation item, as a css class.
   * It will be passed to the SideNav item when the topnav is used inside an application container.
   *
   * @since 23.0
   */
  readonly icon = input('');

  private readonly childElements = contentChildren(DF_TOPNAV_NAVIGATION_ELEMENT);
  private readonly deepChildLinks = contentChildren(DfTopNavNavigationLink, { descendants: true });
  private readonly rootChildLinks = computed(() =>
    this.childElements().filter((child): child is DfTopNavNavigationLink => child instanceof DfTopNavNavigationLink)
  );

  private readonly topNav = inject(DfTopNav);
  private readonly dropdownMode = computed(() => this.topNav.mode() === 'dropdown');

  /**
   * Indicates if the navigation item is currently active based on the Router state of its child links.
   */
  readonly active = computed(() => this.deepChildLinks().some((link) => link.active()));

  constructor() {
    super();
    useDfTopNavNavigationElementStyles();
  }
}
