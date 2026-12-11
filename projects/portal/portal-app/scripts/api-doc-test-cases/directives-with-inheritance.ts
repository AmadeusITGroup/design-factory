import { Directive, input, output } from '@angular/core';

/**
 * Root of the inheritance chain (two levels above the concrete widget).
 *
 * @internal
 */
@Directive()
export abstract class RootWidget {
  /**
   * Root input, inherited transitively.
   * @defaultValue `0`
   */
  readonly rootInput = input<number>(0);

  /**
   * Root property, inherited transitively.
   */
  readonly rootProperty: string = 'root';
}

/**
 * Abstract base for the widget.
 *
 * @internal
 */
@Directive()
export abstract class BaseWidget extends RootWidget {
  /**
   * Shared base input.
   * @defaultValue `false`
   */
  readonly baseInput = input<boolean>(false);

  /**
   * Shared base output.
   */
  readonly baseEvent = output<string>();

  /**
   * Shared base property.
   */
  readonly baseProperty: number = 1;

  /**
   * Shared base method.
   * @since 2.0.0
   */
  baseMethod(id: string) {}
}

/**
 * Concrete widget.
 */
@Directive({
  selector: '[concrete]',
  exportAs: 'concrete'
})
export class ConcreteWidget extends BaseWidget {
  /**
   * Own input.
   */
  readonly ownInput = input<string>('');

  /**
   * Own method.
   */
  ownMethod() {}
}
