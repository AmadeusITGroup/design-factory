import { Directive, input, model } from '@angular/core';

/**
 * Foo doc
 */
@Directive({
  selector: '[foo]'
})
export class Foo {
  /**
   * Input with an effective default supplied outside the Angular initializer.
   *
   * @defaultValue `true`
   */
  effectiveDefault = input(undefined);

  /**
   * Input whose documented default should override the initializer.
   *
   * @defaultValue `'md'`
   */
  initializerDefault = input('sm');

  /**
   * Model with an implicit input and output.
   *
   * @defaultValue `false`
   */
  modelDefault = model(false);
}
