import { Component, InjectionToken, Signal, ViewEncapsulation } from '@angular/core';
import { useComponentStyles } from '@design-factory/angular/internals';

/**
 * @internal
 * An Injection Token for the DfTopNavNavigationElement interface, which represents a navigation element in the top navigation component.
 */
export const DF_TOPNAV_NAVIGATION_ELEMENT = new InjectionToken<DfTopNavNavigationElement>(
  'DF_TOPNAV_NAVIGATION_ELEMENT'
);

/**
 * @internal
 * An abstract class that defines the structure of a navigation element in the top navigation component.
 * It includes an abstract property 'active' which is a Signal that indicates whether the navigation element is active or not.
 */
export abstract class DfTopNavNavigationElement {
  abstract readonly active: Signal<boolean>;
}

/**
 * Shared styles for DF top navigation elements.
 *
 * @internal
 */
@Component({
  selector: 'df-topnav-navigation-element-styles',
  encapsulation: ViewEncapsulation.None,
  styles: `
    @use '@design-factory/components-styles/topnav/link';
  `,
  template: ''
})
export class DfTopNavNavigationElementStyles {}

/**
 * Hook to apply the shared DF top navigation element styles to a component.
 *
 * @internal
 */
export function useDfTopNavNavigationElementStyles() {
  useComponentStyles(DfTopNavNavigationElementStyles);
}
