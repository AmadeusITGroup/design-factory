import {
  type LimitKey,
  MAX,
  maxError,
  MAX_NUMBER,
  metadata,
  MIN,
  minError,
  MIN_NUMBER,
  schema,
  validate
} from '@angular/forms/signals';

/**
 * Signal Forms types the bound of a field as its own value type, which does not fit an array-valued range slider even
 * though its bounds are plain numbers. The key still resolves to the numeric bound at runtime.
 */
const asArrayBound = (key: LimitKey<number>) => key as unknown as LimitKey<number[]>;

/**
 * Requires every value of a range slider field to stay within the given bounds.
 *
 * The Signal Forms `min` and `max` validators only support numeric fields, so they cannot be applied to the `number[]`
 * field of a `DfRangeSlider`. This schema reports the same `min` and `max` errors and publishes the same field metadata,
 * which the `DfRangeSlider` picks up to constrain its own bounds.
 *
 * @param bounds - Returns the bounds allowed for every handle. An omitted bound is not constrained.
 *
 * @example
 * ```ts
 * readonly priceForm = form(this.model, (schemaPath) => {
 *   apply(schemaPath.price, rangeBounds(() => ({ min: 10, max: this.maximum() })));
 * });
 * ```
 *
 * @since 22.1
 */
export const rangeBounds = (bounds: () => { min?: number; max?: number }) =>
  schema<number[]>((path) => {
    metadata(path, MIN, () => asArrayBound(MIN_NUMBER));
    metadata(path, MAX, () => asArrayBound(MAX_NUMBER));
    metadata(path, MIN_NUMBER, () => bounds().min);
    metadata(path, MAX_NUMBER, () => bounds().max);
    validate(path, ({ value }) => {
      const { min, max } = bounds();
      return [
        ...(min !== undefined && value().some((handle) => handle < min) ? [minError(min)] : []),
        ...(max !== undefined && value().some((handle) => handle > max) ? [maxError(max)] : [])
      ];
    });
  });
