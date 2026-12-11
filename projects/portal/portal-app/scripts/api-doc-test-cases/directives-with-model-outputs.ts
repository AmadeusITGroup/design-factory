import { Directive, model, output } from '@angular/core';

/**
 * Foo doc
 */
@Directive({
  selector: '[foo]'
})
export class Foo {
  /**
   * A model producing an implicit output named after the model.
   */
  readonly checked = model<boolean>(false);

  /**
   * An aliased model whose implicit output uses the alias.
   */
  readonly internalValue = model<number>(0, { alias: 'value' });

  /**
   * An explicit output colliding with the aliased model's implicit output: deduped.
   */
  readonly valueChanged = output<number>({ alias: 'value' });
}
