import { booleanAttribute, Directive, input } from '@angular/core';

/**
 * Exercises the various `@defaultValue` authoring styles the parser must normalize:
 * backtick- vs quote-wrapped, keyword vs string vs number vs expression. All inputs
 * use `undefined` initializers so the value comes from the tag, not the initializer.
 */
@Directive({
  selector: '[foo]'
})
export class Foo {
  /**
   * Keyword wrapped in single quotes — must render bare.
   * @defaultValue 'false'
   */
  readonly quotedKeyword = input(undefined, { transform: booleanAttribute });

  /**
   * Keyword wrapped in backticks — must render bare.
   * @defaultValue `true`
   */
  readonly backtickKeyword = input(undefined, { transform: booleanAttribute });

  /**
   * String wrapped in single quotes — must stay single-quoted.
   * @defaultValue 'md'
   */
  readonly quotedString = input<string>();

  /**
   * String wrapped in backticks+quotes — must stay single-quoted.
   * @defaultValue `'end'`
   */
  readonly backtickQuotedString = input<string>();

  /**
   * Number — must render bare.
   * @defaultValue 2
   */
  readonly numberValue = input<number>();

  /**
   * Expression — must render bare (no quotes added).
   * @defaultValue `() => ''`
   */
  readonly expressionValue = input<() => string>();

  /**
   * Dotted member reference — must render bare, not as a string.
   * @defaultValue `document.body`
   */
  readonly memberRef = input<HTMLElement | null>(null);
}
