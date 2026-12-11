class SomeOtherClass {}
class AnotherClass {}

/**
 * An interface with {@link SomeOtherClass} reference.
 */
export interface WithLinks {
  // --- Single link scenarios ---

  /**
   * See {@link https://angular.dev/api/core/Signal | Signal} for more info.
   */
  urlLinkWithLabel?: string;

  /**
   * See {@link https://angular.dev/api/core/Signal} for more info.
   */
  urlLinkWithoutLabel?: string;

  /**
   * Uses {@link SomeOtherClass | the other class} internally.
   */
  resolvedRefWithLabel?: string;

  /**
   * References {@link SomeOtherClass} directly.
   */
  resolvedRefWithoutLabel?: string;

  /**
   * Uses {@link UnknownClass | the unknown class} internally.
   */
  unresolvedRefWithLabel?: string;

  /**
   * References {@link UnknownClass} directly.
   */
  unresolvedRefWithoutLabel?: string;

  // --- Multiple links in the same comment ---

  /**
   * Uses {@link SomeOtherClass | the other class} and {@link AnotherClass} together.
   */
  multipleResolvedRefs?: string;

  /**
   * See {@link https://angular.dev/api/core/Signal | Signal} and {@link https://angular.dev/api/core/WritableSignal | WritableSignal} for more info.
   */
  multipleUrlLinks?: string;

  /**
   * Combines {@link https://angular.dev/api/core/Signal | Signal} with {@link SomeOtherClass | the other class} reference.
   */
  mixedLinks?: string;

  // --- design-factory.amadeus.net link scenarios ---

  /**
   * See {@link https://design-factory.amadeus.net/components/button | Button} for details.
   */
  dfLinkWithLabel?: string;

  /**
   * See {@link https://design-factory.amadeus.net/components/button} for details.
   */
  dfLinkWithoutLabel?: string;
}
