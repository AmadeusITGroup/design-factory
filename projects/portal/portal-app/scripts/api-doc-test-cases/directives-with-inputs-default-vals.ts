import { Directive, input } from '@angular/core';

/**
 * Foo doc
 */
@Directive({
  selector: '[foo]'
})
export class Foo {
  fooBoolean = input<boolean>(false);
  fooNumber = input<number>(5);
  fooString = input<string>('bar');
}
