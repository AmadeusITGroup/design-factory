import { Component, computed, contentChild, contentChildren, inject, input, model, viewChild } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { DfSidenavItemDesktopComponent } from './sidenav-item-desktop.component';
import { DfSidenavItemMobileComponent } from './sidenav-item-mobile.component';
import { DfSidenavLinkComponent } from '../sidenav-link/sidenav-link.component';
import { DfSidenavComponent } from '../sidenav';
import { DfSidenavIconDirective } from '../sidenav-icon.directive';

/**
 * Sidenav element that should be nested inside <df-sidenav> or <df-sidenav-item>
 * @since 21.0.0
 */
@Component({
  selector: 'df-sidenav-item',
  template: `
    <ng-template #iconSlot>
      <ng-content select="[dfSidenavIcon]" />
    </ng-template>
    <ng-template #content>
      <ng-content />
    </ng-template>

    @if (sidenav['isMobileDevice']()) {
      <df-sidenav-item-mobile
        [label]="label()"
        [(collapsed)]="collapsed"
        [icon]="icon()"
        [wrapperHasIconContent]="wrapperHasIconContent()"
      >
        <ng-container [ngTemplateOutlet]="iconSlot" ngProjectAs="[dfSidenavIcon]" />
        <ng-container [ngTemplateOutlet]="content" />
      </df-sidenav-item-mobile>
    } @else {
      <df-sidenav-item-desktop
        [label]="label()"
        [(collapsed)]="collapsed"
        [icon]="icon()"
        [wrapperHasIconContent]="wrapperHasIconContent()"
      >
        <ng-container [ngTemplateOutlet]="iconSlot" ngProjectAs="[dfSidenavIcon]" />
        <ng-container [ngTemplateOutlet]="content" />
      </df-sidenav-item-desktop>
    }
  `,
  imports: [DfSidenavItemDesktopComponent, DfSidenavItemMobileComponent, NgTemplateOutlet],
  host: {
    role: 'listitem',
    style: 'display: block;',
    '[class.df-sidenav-mobile]': "sidenav['isMobileDevice']()"
  }
})
export class DfSidenavItemComponent {
  /**
   * Label of the sidenav item
   */
  readonly label = input.required<string>();
  /**
   * Flag whether the sidenav item is collapsed
   * @defaultValue `false`
   */
  readonly collapsed = model(false);
  /**
   * Optional icon class for the sidenav item
   */
  readonly icon = input('');
  /**
   * Reference to the parent element containing this item
   */
  private readonly parentWrapper = inject(DfSidenavItemComponent, {
    optional: true,
    skipSelf: true
  });
  /**
   * Child sidenav items nested inside this item
   */
  private readonly childrenItems = contentChildren(DfSidenavItemComponent, { descendants: true });
  /**
   * Child sidenav links nested inside this item
   */
  private readonly childrenLinks = contentChildren(DfSidenavLinkComponent, { descendants: true });
  /**
   * Reference to the desktop instance of the sidenav item
   */
  private readonly desktopInstance = viewChild(DfSidenavItemDesktopComponent);
  /**
   * Reference to the mobile instance of the sidenav item
   */
  private readonly mobileInstance = viewChild(DfSidenavItemMobileComponent);
  private readonly iconContentQuery = contentChild(DfSidenavIconDirective);
  private readonly wrapperHasIconContent = computed(() => this.icon() !== '' || this.iconContentQuery() !== undefined);
  private readonly sidenav = inject(DfSidenavComponent);
}
