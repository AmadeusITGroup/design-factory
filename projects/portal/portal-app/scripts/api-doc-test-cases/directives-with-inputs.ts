import { Directive, input } from '@angular/core';

/**
 * Foo doc
 */
@Directive({
  selector: '[foo]'
})
export class Foo {
  /**
   * Has default value
   */
  foo = input(5);

  /**
   * Bar doc
   */
  bar = input<string>();

  baz = input<string | boolean>();

  notAnInput: any;

  set notAnInputEither(val: any) {}

  regularMethod() {}
}
