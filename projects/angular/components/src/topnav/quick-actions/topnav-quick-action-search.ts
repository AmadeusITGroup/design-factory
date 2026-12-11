import { Component, contentChild, input, TemplateRef } from '@angular/core';
import { DF_TOPNAV_QUICK_ACTION_ELEMENT, DfTopNavQuickActionElement } from './topnav-quick-action-element';
import { NgTemplateOutlet } from '@angular/common';
/**
 * @import { DfTopNavQuickActions } from '@design-factory/angular/topnav';
 * @import { DfInputGroup } from '@design-factory/angular/input';
 */

/**
 * The TopNav quick action search component, used to display a search input in the TopNav quick actions.
 *
 * Use it inside {@link DfTopNavQuickActions} and provide an `ng-template` containing a {@link DfInputGroup} with a search input.
 * The same template is used inline on desktop and in the quick actions drawer on smaller screens.
 *
 * See {@link https://design-factory.amadeus.net/components/topnav/developer#quick-actions|Design Factory example}
 * @since 21.1
 */
@Component({
  selector: 'df-topnav-quick-action-search',
  template: `<ng-container [ngTemplateOutlet]="templateRef()" />`,
  host: {
    role: 'search',
    '[attr.aria-label]': 'ariaLabel()'
  },
  imports: [NgTemplateOutlet],
  providers: [{ provide: DF_TOPNAV_QUICK_ACTION_ELEMENT, useExisting: DfTopNavQuickActionSearch }]
})
export class DfTopNavQuickActionSearch extends DfTopNavQuickActionElement {
  private readonly templateRef = contentChild.required(TemplateRef<unknown>);

  /**
   * The aria-label of the search.
   *
   * It is required to set it if you have more than one global search in your page, to allow assistive technologies to differentiate between them.
   * See [ARIA guidelines](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/search_role) for more information.
   */
  readonly ariaLabel = input<string>();
}
