import { Directive, input } from '@angular/core';

/**
 * Foo doc
 */
@Directive({
  selector: '[foo]'
})
export class Foo {
  fooBoolean = input(false);
  fooNumber = input(5);
  fooString = input('bar');
}
