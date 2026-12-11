class SomeOtherClass {}

/**
 * An interface with {@link SomeOtherClass} reference.
 */
export interface WithComponentLinks {
  /**
   * Uses {@link SomeOtherClass | the other class} internally.
   */
  resolvedRefWithLabel?: string;

  /**
   * References {@link SomeOtherClass} directly.
   */
  resolvedRefWithoutLabel?: string;
}
