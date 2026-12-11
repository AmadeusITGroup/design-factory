import { Directive, input, model, output } from '@angular/core';

type CoreSize = 'sm' | 'md' | 'lg';
type PublicSize = CoreSize;
type TransitiveSize = PublicSize;

/**
 * Foo doc
 */
@Directive({
  selector: '[foo]'
})
export class Foo {
  /**
   * Inferred boolean input.
   */
  inferredBoolean = input(false);

  /**
   * Model with an explicitly declared change output.
   */
  explicitModel = model<PublicSize>('sm');

  explicitModelChange = output<PublicSize>();

  /**
   * Inline union input.
   */
  inlineUnion = input<'start' | 'end'>('start');

  /**
   * Public alias input.
   */
  publicAlias = input<PublicSize>('md');

  /**
   * Transitive alias input.
   */
  transitiveAlias = input<TransitiveSize>('lg');

  /**
   * Required public alias input.
   */
  requiredAlias = input.required<PublicSize>();

  /**
   * Public alias model.
   */
  sizeModel = model<PublicSize>('sm');

  /**
   * Public alias output.
   */
  sizeChanged = output<PublicSize>();
}
