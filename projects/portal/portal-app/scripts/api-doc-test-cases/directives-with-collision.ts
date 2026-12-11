import { Directive, input } from '@angular/core';

/**
 * Base with a value input.
 *
 * @internal
 */
@Directive()
export abstract class CollisionBase {
  /**
   * Base value.
   * @defaultValue `0`
   */
  readonly value = input<number>(0);
}

/**
 * Widget overriding the inherited input.
 */
@Directive({
  selector: '[colliding]'
})
export class CollidingWidget extends CollisionBase {
  /**
   * Own value.
   * @defaultValue `1`
   */
  override readonly value = input<number>(1);
}
