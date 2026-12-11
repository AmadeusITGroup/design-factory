import {
  booleanAttribute,
  Component,
  computed,
  Directive,
  inject,
  InjectionToken,
  input,
  ViewEncapsulation
} from '@angular/core';
import { suppressInitialTransition, useComponentStyles } from '@design-factory/angular/internals';
import type { DfButtonAppearance, DfButtonSize, DfButtonVariant } from './button.types';

/**
 * Interface for the `dfButtonGroup` directive, which is provided to all `dfButton` elements in a group.
 *
 * @since 22.0
 * @internal
 */
export interface ɵDfButtonGroupInterface {
  readonly effectiveSize: () => DfButtonSize;
  readonly appearance: () => 'solid' | 'outline';
  readonly mirror: () => boolean;
  readonly orientation: () => 'horizontal' | 'vertical';
}

/**
 * Injection token for the `dfButtonGroup` directive, which is provided to all `dfButton` elements in a group.
 *
 * @since 22.0
 * @internal
 */
export const ɵDfButtonGroupInjectionToken = new InjectionToken<ɵDfButtonGroupInterface>('DfButtonGroup');

/**
 * Shared visual directive for DF button-like elements.
 *
 * @since 22.0
 * @internal
 */
@Directive({
  host: {
    class: 'df-btn',
    '[class.df-btn-solid]': `resolvedAppearance() === 'solid'`,
    '[class.df-btn-outline]': `resolvedAppearance() === 'outline'`,
    '[class.df-btn-text]': `resolvedAppearance() === 'text'`,
    '[class.df-btn-transparent]': `resolvedTransparent() && resolvedAppearance() !== 'solid'`,
    '[class.df-btn-primary]': `resolvedVariant() === 'primary'`,
    '[class.df-btn-neutral]': `resolvedVariant() === 'neutral'`,
    '[class.df-btn-danger]': `resolvedVariant() === 'danger'`,
    '[class.df-btn-mirror]': 'resolvedMirror()',
    '[class.df-btn-sm]': `resolvedSize() === 'sm'`,
    '[class.df-btn-lg]': `resolvedSize() === 'lg'`
  }
})
export class ɵDfButtonVisual {
  /**
   * The button group that contains this button, if any.
   */
  private readonly buttonGroup = inject(ɵDfButtonGroupInjectionToken, { optional: true });
  /**
   * Semantic variant of the button. Forced to `'primary'` if the button is in a button group.
   * @defaultValue `'primary'`
   */
  readonly variant = input<DfButtonVariant>('primary');
  /**
   * Effective variant applied to the host. Resolves to `'primary'` when the button is in a button group,
   * otherwise falls back to the `variant` input.
   */
  private readonly resolvedVariant = this.buttonGroup ? () => 'primary' as const : this.variant;
  /**
   * Visual appearance of the button. In a button group, the group appearance is used unless the
   * button sets an explicit `'solid'` or `'outline'` appearance.
   * @defaultValue `'solid'`
   */
  readonly appearance = input<DfButtonAppearance>();
  /**
   * Effective appearance applied to the host. In a button group, resolves to the group appearance
   * unless the button sets an explicit `'solid'` or `'outline'` appearance; otherwise falls back to
   * the `appearance` input or `'solid'`.
   */
  private readonly resolvedAppearance = computed(() => {
    const appearance = this.appearance();
    if (this.buttonGroup && (!appearance || appearance === 'text')) {
      return this.buttonGroup.appearance();
    }
    return appearance ?? 'solid';
  });
  /**
   * Size of the button. Ignored if the button is in a button group (the group size is used instead).
   * @defaultValue `'md'`
   */
  readonly size = input<DfButtonSize>('md');
  /**
   * Effective size applied to the host. Resolves to the group size when the button is in a button
   * group; otherwise falls back to the `size` input.
   */
  private readonly resolvedSize = this.buttonGroup ? this.buttonGroup.effectiveSize : this.size;
  /**
   * Makes outline and text buttons transparent. Solid buttons are unaffected.
   * Ignored if the button is in a button group (transparent buttons are currently not supported in groups).
   * @defaultValue `false`
   */
  readonly transparent = input(false, { transform: booleanAttribute });
  /**
   * Effective transparent flag applied to the host. Always false in a button group, otherwise falls
   * back to the `transparent` input.
   */
  private readonly resolvedTransparent = this.buttonGroup ? () => false : this.transparent;
  /**
   * Enables mirrored styling for inverse surfaces.
   * Ignored if the button is in a button group (the group value is used instead).
   * @defaultValue `false`
   */
  readonly mirror = input(false, { transform: booleanAttribute });
  /**
   * Effective mirror flag applied to the host. Resolves to the group value when the button is in a
   * button group, otherwise falls back to the `mirror` input.
   */
  private readonly resolvedMirror = this.buttonGroup ? this.buttonGroup.mirror : this.mirror;

  constructor() {
    suppressInitialTransition();
  }
}

/**
 * Shared styles for DF button-like elements.
 *
 * @internal
 */
@Component({
  selector: 'df-button-styles',
  encapsulation: ViewEncapsulation.None,
  styles: `
    @use '@design-factory/components-styles/button';
  `,
  template: ''
})
export class ɵDfButtonStyles {}

/**
 * Hook to apply the shared DF button styles to a component.
 *
 * @internal
 */
export function ɵuseDfButtonStyles() {
  useComponentStyles(ɵDfButtonStyles);
}
