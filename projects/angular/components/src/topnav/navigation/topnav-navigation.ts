import { Component, contentChildren, ViewEncapsulation } from '@angular/core';
import { DF_TOPNAV_NAVIGATION_ELEMENT } from './topnav-navigation-element';

/**
 * The TopNav navigation component, used to display a list of navigation items in the TopNav.
 * @since 21.1
 */
@Component({
  selector: 'df-topnav-navigation',
  template: `<ng-content />`,
  host: {
    class: 'df-topnav-navigation',
    role: 'list'
  },
  styles: "@use '@design-factory/components-styles/topnav/navigation';",
  encapsulation: ViewEncapsulation.None
})
export class DfTopNavNavigation {
  private readonly childrenElements = contentChildren(DF_TOPNAV_NAVIGATION_ELEMENT);
}
