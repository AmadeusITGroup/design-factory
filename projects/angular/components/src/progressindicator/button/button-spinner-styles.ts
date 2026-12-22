import { Component, ViewEncapsulation } from '@angular/core';
import { useComponentStyles } from '@design-factory/angular/internals';

/**
 * Shared styles for the button spinner component and icon-button loading directive.
 *
 * @internal
 */
@Component({
  selector: 'df-button-spinner-styles',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/progressindicator/button-spinner';",
  template: ''
})
class DfButtonSpinnerStyles {}

/**
 * Hook to apply the shared button spinner styles to a component or directive.
 *
 * @internal
 */
export function useDfButtonSpinnerStyles(): void {
  useComponentStyles(DfButtonSpinnerStyles);
}
