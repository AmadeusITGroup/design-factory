import { computed, Directive, input, signal } from '@angular/core';

/**
 * Inputs/properties whose initializers are expressions rather than literals. Only
 * literal and object/array-literal initializers are reported as default values; a
 * `computed()`/`signal()`/function initializer is implementation detail and yields
 * no default (an explicit `@defaultValue` tag would be needed to show one).
 */
@Directive({
  selector: '[foo]'
})
export class Foo {
  /**
   * Object-literal default is meaningful and kept.
   */
  readonly options = input<{ exact: boolean }>({ exact: false });

  /**
   * Function default is not reported (no `@defaultValue` tag).
   */
  readonly formatter = input<() => string>(() => '');

  /**
   * Computed signal property — reactive state, not a default.
   */
  readonly derived = computed(() => 1);

  /**
   * Writable signal property — reactive state, not a default.
   */
  readonly items = signal<string[]>([]);
}
