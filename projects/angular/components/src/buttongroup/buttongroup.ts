import { useComponentStyles } from '@design-factory/angular/internals';
import { booleanAttribute, Component, input, ViewEncapsulation } from '@angular/core';
import { DfButtonSize, ɵDfButtonGroupInjectionToken, ɵDfButtonGroupInterface } from '@design-factory/angular/button';

/**
 * Shared styles for the button group component.
 *
 * @internal
 */
@Component({
  selector: 'df-buttongroup-styles',
  encapsulation: ViewEncapsulation.None,
  styles: "@use '@design-factory/components-styles/buttongroup';",
  template: ''
})
class DfButtonGroupStyles {}

/**
 * Hook to apply the shared button group styles to a component.
 *
 * @internal
 */
function useDfButtonGroupStyles(): void {
  useComponentStyles(DfButtonGroupStyles);
}

/**
 * Groups a set of related `dfButton` actions, rendering them as a single visually joined control.
 *
 * Project `dfButton` elements as content:
 *
 * ```html
 * <df-button-group [size]="'md'" [appearance]="'outline'">
 *   <button dfButton [appearance]="'solid'">Main action</button>
 *   <button dfButton>Left</button>
 *   <button dfButton>Middle</button>
 *   <button dfButton>Right</button>
 * </df-button-group>
 * ```
 *
 * @since 22.0
 */
@Component({
  selector: 'df-button-group',
  host: {
    role: 'group',
    class: 'df-btn-group',
    '[class.df-btn-group-horizontal]': `orientation() === 'horizontal'`,
    '[class.df-btn-group-vertical]': `orientation() === 'vertical'`
  },
  providers: [
    {
      provide: ɵDfButtonGroupInjectionToken,
      useExisting: DfButtonGroup
    }
  ],
  template: `<ng-content />`
})
export class DfButtonGroup implements ɵDfButtonGroupInterface {
  constructor() {
    useDfButtonGroupStyles();
  }

  /**
   * The size of the buttons in the group.
   * @defaultValue `'md'`
   */
  readonly size = input<DfButtonSize>('md');
  /**
   * The appearance of the buttons in the group.
   * @defaultValue `'outline'`
   */
  readonly appearance = input<'solid' | 'outline'>('outline');
  /**
   * Enables mirrored styling for inverse surfaces.
   * @defaultValue `false`
   */
  readonly mirror = input(false, { transform: booleanAttribute });
  /**
   * The orientation of the button group.
   * @defaultValue `'horizontal'`
   */
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  /**
   * The effective size of the buttons in the group. Resolves to the `size` input.
   * @internal
   */
  readonly effectiveSize: () => DfButtonSize = this.size;
}
