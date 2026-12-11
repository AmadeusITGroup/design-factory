import { booleanAttribute, Directive, input } from '@angular/core';

/**
 * A directive whose members place the `@since` tag before the description prose,
 * which the TypeScript compiler attaches to the tag text rather than the symbol's
 * documentation comment. The parser must still split the bare version off the
 * leading prose word (the `21.1.0\n\nFlag ...` regression).
 */
@Directive({
  selector: '[foo]'
})
export class Foo {
  /**
   * @since 21.1.0
   *
   * Flag to disable the automatic scroll to the active link.
   */
  readonly disableAutoScroll = input(false, { transform: booleanAttribute });

  /**
   * @since 1.2.3
   * Single-line prose right after the version.
   */
  readonly inline = input(false, { transform: booleanAttribute });
}
