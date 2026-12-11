import { booleanAttribute, Directive, Input, input } from '@angular/core';

/**
 * Foo doc
 */
@Directive({
  selector: '[foo]'
})
export class Foo {
  /**
   * Aliased input declared with a default and an options object.
   */
  readonly content = input<string | undefined>(undefined, { alias: 'dfTooltip' });

  /**
   * Aliased required input (alias in the first argument).
   */
  readonly use = input.required<string>({ alias: 'dfUse' });

  /**
   * Aliased input with a transform.
   * @defaultValue `false`
   */
  readonly disabled = input(undefined, { alias: 'dfDisabled', transform: booleanAttribute });

  /**
   * Plain input, no alias.
   */
  readonly size = input<'sm' | 'md'>('md');

  /**
   * Classic `@Input()` accessor pair should be reported as an input.
   */
  @Input()
  set required(value: unknown) {
    this._required = booleanAttribute(value);
  }
  get required(): boolean {
    return this._required ?? false;
  }
  private _required: boolean | undefined;

  /**
   * ECMAScript private field — must never be documented even though it has a doc comment.
   */
  readonly #internalState = { ready: false };
}
