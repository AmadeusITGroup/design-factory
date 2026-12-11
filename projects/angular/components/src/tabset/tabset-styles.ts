import { Component, ViewEncapsulation } from '@angular/core';
import { useComponentStyles } from '@design-factory/angular/internals';

/**
 * Shared styles for the tabset component.
 *
 * @internal
 */
@Component({
  selector: 'df-tabset-styles',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/tabset';",
  template: ''
})
class DfTabSetStyles {}

/**
 * Hook to apply the shared tabset styles to a component.
 *
 * @internal
 */
export function useDfTabSetStyles(): void {
  useComponentStyles(DfTabSetStyles);
}
