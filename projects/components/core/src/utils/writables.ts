import {
  allowNull,
  clamp,
  isArray,
  isBoolean,
  isFromEnum,
  isFunction,
  isHTMLElement,
  isNumber,
  isString
} from './internal/checks';
import type { PickRequired, WritableWithDefaultOptions } from '../types';
import { INVALID_VALUE } from '../types';

/**
 * Check if a value respects a provided type guard.
 *
 * @template T - The type that the filter function validates.
 * @param filter - A function that takes a value and returns a boolean indicating
 *                 whether the value is of type T.
 * @returns A function that takes a value and returns the value if it passes the filter,
 *          otherwise returns `INVALID_VALUE`.
 */
export const testToNormalizeValue =
  <T>(filter: (value: unknown) => value is T): ((value: unknown) => T | typeof INVALID_VALUE) =>
  (value: unknown) =>
    filter(value) ? value : INVALID_VALUE;

const numberNormalizeFn = testToNormalizeValue(isNumber);

/**
 * A writable object with default options for handling numbers.
 */
export const typeNumber: PickRequired<WritableWithDefaultOptions<number>, 'normalizeValue'> = {
  normalizeValue: numberNormalizeFn
};

/**
 * Options for specifying the behavior of number range validation.
 */
export interface TypeNumberInRangeOptions {
  /** If `true`, the range checking will be strict, excluding the minimum and maximum values. Default is `false`. */
  strict?: boolean;

  /** If `true`, values outside the range will be clamped to the minimum or maximum. Default is `true`. */
  useClamp?: boolean;
}

/**
 * Factory function for creating a type constraint for numbers within a specified range.
 *
 * @param min - The minimum value.
 * @param max - The maximum value.
 * @param options - Additional options to customize the behavior.
 *
 * @returns A type guard function that returns the clamp value or INVALID_VALUE depending on the provided options.
 */
export function typeNumberInRangeFactory(
  min: number,
  max: number,
  options: TypeNumberInRangeOptions = {}
): PickRequired<WritableWithDefaultOptions<number>, 'normalizeValue'> {
  const { strict = false, useClamp = true } = options;
  return {
    normalizeValue: (value) => {
      let normalizedNumber = numberNormalizeFn(value);
      if (normalizedNumber !== INVALID_VALUE) {
        if (!strict && useClamp) {
          normalizedNumber = clamp(normalizedNumber, max, min);
        }
        if (normalizedNumber >= min && normalizedNumber <= max) {
          if (!strict || (normalizedNumber !== min && normalizedNumber !== max)) {
            return normalizedNumber;
          }
        }
      }
      return INVALID_VALUE;
    }
  };
}

/**
 * A writable object with default options for boolean values.
 *
 * This object provides a normalized way to handle boolean values
 * using the `WritableWithDefaultOptions` interface. The `normalizeValue`
 * function ensures that the value is properly validated and normalized
 * as a boolean.
 */
export const typeBoolean: PickRequired<WritableWithDefaultOptions<boolean>, 'normalizeValue'> = {
  normalizeValue: testToNormalizeValue(isBoolean)
};

/**
 * A writable with default options that normalizes its value to a boolean or null.
 *
 * This writable uses a normalization function that allows null values and ensures
 * the value is a boolean.
 */
export const typeBooleanOrNull: PickRequired<WritableWithDefaultOptions<boolean | null>, 'normalizeValue'> = {
  normalizeValue: testToNormalizeValue(allowNull(isBoolean))
};

/**
 * A writable object with default options for string values.
 *
 * This object provides a normalized value for strings using the `testToNormalizeValue` function
 * with the `isString` validator.
 */
export const typeString: PickRequired<WritableWithDefaultOptions<string>, 'normalizeValue'> = {
  normalizeValue: testToNormalizeValue(isString)
};

/**
 * A writable with default options that normalizes its value to a string or null.
 *
 * This object provides a normalized value for strings using the `testToNormalizeValue` function
 * with the `isString` validator.
 */
export const typeStringOrNull: PickRequired<WritableWithDefaultOptions<string | null>, 'normalizeValue'> = {
  normalizeValue: testToNormalizeValue(allowNull(isString))
};

/**
 * A writable with default options that normalizes its value to a number or null.
 *
 * This writable uses a normalization function that allows null values and ensures
 * the value is a boolean.
 */
export const typeNumberOrNull: PickRequired<WritableWithDefaultOptions<number | null>, 'normalizeValue'> = {
  normalizeValue: testToNormalizeValue(allowNull(isNumber))
};

/**
 * A writable object that holds a function type with default options.
 */
export const typeFunction: PickRequired<
  WritableWithDefaultOptions<(...args: any[]) => any>,
  'normalizeValue' | 'equal'
> = {
  normalizeValue: testToNormalizeValue(isFunction),
  equal: Object.is
};

/**
 * A writable object with default options for handling values of type `HTMLElement` or `null`.
 *
 * This object provides:
 * - `normalizeValue`: A function to normalize the value, ensuring it is either an `HTMLElement` or `null`.
 * - `equal`: A function to compare two values for equality using `Object.is`.
 */
export const typeHTMLElementOrNull: PickRequired<
  WritableWithDefaultOptions<HTMLElement | null>,
  'normalizeValue' | 'equal'
> = {
  normalizeValue: testToNormalizeValue(allowNull(isHTMLElement)),
  equal: Object.is
};

const arrayEqual = (a: readonly any[], b: readonly any[]): boolean => {
  if (a === b) {
    return true;
  } else {
    if (a?.length !== b?.length) {
      return false;
    }
    return a.every((val, index) => val === b[index]);
  }
};

/**
 * A writable object with default options for handling arrays.
 */
export const typeArray: PickRequired<WritableWithDefaultOptions<any[]>, 'normalizeValue' | 'equal'> = {
  normalizeValue: testToNormalizeValue(isArray),
  equal: arrayEqual
};

/**
 * Build an enum normalizer
 * @template T - the enum type
 * @param enumList - list of enum values to check
 * @returns the enum normalizer
 */
export function createTypeEnum<T>(enumList: T[]): PickRequired<WritableWithDefaultOptions<T>, 'normalizeValue'> {
  return {
    normalizeValue: testToNormalizeValue(isFromEnum(enumList))
  };
}

/**
 * Build a normalizer for space-separated string values.
 *
 * Accepts either a `T[]` array or a space-separated string (e.g. `"a b c"`).
 * Each item is validated through the provided `normalizeItem` function, which
 * may return a single value, an array of values (allowing one token to expand
 * into multiple items), or `INVALID_VALUE` to reject the input.
 *
 * @template T - The string literal union type of valid items.
 * @param normalizeItem - A function that validates and normalizes a single item string
 *                        into one or more `T` values, or returns `INVALID_VALUE` if invalid.
 * @returns A `WritableWithDefaultOptions` that normalizes `readonly T[] | string` into `readonly T[]`.
 */
export function createTypeStringSpacedArray<T>(
  normalizeItem: (value: string) => T | readonly T[] | typeof INVALID_VALUE
): PickRequired<WritableWithDefaultOptions<readonly T[]>, 'normalizeValue' | 'equal'> {
  return {
    normalizeValue: (value) => {
      const trimmed = isString(value) ? value.trim() : undefined;
      const items =
        trimmed !== undefined ? (trimmed === '' ? [] : trimmed.split(/\s+/)) : isArray(value) ? value : undefined;
      if (!items) {
        return INVALID_VALUE;
      }
      const result: T[] = [];
      for (const item of items) {
        const normalized = normalizeItem(item);
        if (normalized === INVALID_VALUE) {
          return INVALID_VALUE;
        } else if (isArray(normalized)) {
          result.push(...normalized);
        } else {
          result.push(normalized as T);
        }
      }
      return result;
    },
    equal: arrayEqual
  };
}
