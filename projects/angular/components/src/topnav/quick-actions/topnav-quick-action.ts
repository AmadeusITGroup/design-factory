import { Component, contentChild, Directive, inject, TemplateRef } from '@angular/core';
import { DF_TOPNAV_QUICK_ACTION_ELEMENT, DfTopNavQuickActionElement } from './topnav-quick-action-element';
import { NgTemplateOutlet } from '@angular/common';
import { DfTopNav } from '../topnav';
/**
 * @import { DfTopNavQuickActionButton } from '@design-factory/angular/topnav';
 */

/**
 * The TopNav action "in topnav" content directive.
 *
 * It drives the display of the {@link DfTopNavQuickAction} on larger screens, where the quick action is displayed in a topnav.
 *
 * @since 21.1
 */
@Directive({ selector: 'ng-template[dfTopNavQuickActionInTopNav]' })
export class DfTopNavQuickActionInTopNav {}

/**
 * The TopNav action "in drawer" content directive.
 *
 * It drives the display of the {@link DfTopNavQuickAction} on smaller screens, where the quick action is displayed in a drawer.
 *
 * @since 21.1
 */
@Directive({ selector: 'ng-template[dfTopNavQuickActionInDrawer]' })
export class DfTopNavQuickActionInDrawer {}

/**
 * The TopNav quick action component, used to display a quick action in the TopNav.
 *
 * Consider using the {@link DfTopNavQuickActionButton} component instead, which provides a button with the appropriate styling and behavior for quick actions in the TopNav.
 *
 * It should be used inside a {@link DfTopNavQuickActions} component.
 * It requires a {@link DfTopNavQuickActionInTopNav} template to be provided as content, which will be displayed in desktop. An optional {@link DfTopNavQuickActionInDrawer} template can also be provided, which will be displayed in mobile and tablet instead of the topnav template.
 *
 * See {@link https://design-factory.amadeus.net/components/topnav/developer#quick-actions|Design Factory example}
 * @since 21.1
 */
@Component({
  selector: 'df-topnav-quick-action',
  template: ` <ng-container *ngTemplateOutlet="content()" /> `,
  imports: [NgTemplateOutlet],
  providers: [{ provide: DF_TOPNAV_QUICK_ACTION_ELEMENT, useExisting: DfTopNavQuickAction }]
})
export class DfTopNavQuickAction extends DfTopNavQuickActionElement {
  protected readonly content = contentChild.required(DfTopNavQuickActionInTopNav, { read: TemplateRef });
  protected readonly drawerContent = contentChild(DfTopNavQuickActionInDrawer, { read: TemplateRef });

  protected readonly mainNavAppliedStyle = inject(DfTopNav)['mainNavAppliedStyle'];
}
