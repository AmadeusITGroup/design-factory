import { writable } from '@amadeus-it-group/tansu';
import type { MockInstance } from 'vitest';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { writableWithDefault } from './stores';
import { createTypeStringSpacedArray, typeArray, typeNumberInRangeFactory } from './writables';
import { INVALID_VALUE } from '../types';

describe(`Writables service`, () => {
  const equal = typeArray.equal;
  let consoleErrorSpy: MockInstance<typeof console.error>;

  beforeEach(() => {
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  test(`should support typeArray`, () => {
    const config$ = writable([0]);
    const store$ = writableWithDefault<number[]>([0], config$, typeArray);
    // set the wrong value
    store$.set(100 as any);
    expect(consoleErrorSpy).toHaveBeenCalledWith('Not setting invalid value', 100);
    // the store is not updated with the wrong value
    expect(store$()).toStrictEqual([0]);

    const testArray = [15, 20];
    store$.set(testArray);

    expect(store$()).toBe(testArray);
  });

  test(`typeArray equal function should compare values`, () => {
    expect(equal([15, 15], [15, 15])).toBe(true);
    expect(equal([15, 15], [15, 10])).toBe(false);
    const arr = [15, 15];
    expect(equal(arr, arr)).toBe(true);
    expect(equal([15], [15, 15])).toBe(false);
    expect(equal([15, 15], [15])).toBe(false);
  });

  describe(`createTypeStringSpacedArray`, () => {
    type Color = 'red' | 'green' | 'blue';
    const validColors: Color[] = ['red', 'green', 'blue'];
    const normalizeColor = (value: string): Color | typeof INVALID_VALUE =>
      validColors.includes(value as Color) ? (value as Color) : INVALID_VALUE;
    const colorType = createTypeStringSpacedArray(normalizeColor);
    const normalizeValue = colorType.normalizeValue;
    const equal = colorType.equal;

    test(`should parse a space-separated string into an array`, () => {
      expect(normalizeValue('red green blue')).toStrictEqual(['red', 'green', 'blue']);
      expect(normalizeValue('red')).toStrictEqual(['red']);
    });

    test(`should handle extra whitespace`, () => {
      expect(normalizeValue('  red   green  ')).toStrictEqual(['red', 'green']);
    });

    test(`should accept an array input`, () => {
      expect(normalizeValue(['red', 'blue'])).toStrictEqual(['red', 'blue']);
    });

    test(`should return INVALID_VALUE for invalid items`, () => {
      expect(normalizeValue('red yellow')).toBe(INVALID_VALUE);
      expect(normalizeValue(['green', 'purple'] as any)).toBe(INVALID_VALUE);
    });

    test(`should return INVALID_VALUE for non-string non-array input`, () => {
      expect(normalizeValue(123 as any)).toBe(INVALID_VALUE);
      expect(normalizeValue(null as any)).toBe(INVALID_VALUE);
      expect(normalizeValue({} as any)).toBe(INVALID_VALUE);
    });

    test(`should return an empty array for an empty or whitespace-only string`, () => {
      expect(normalizeValue('')).toStrictEqual([]);
      expect(normalizeValue('   ')).toStrictEqual([]);
    });

    test(`should support normalizeItem returning an array (expansion)`, () => {
      const expandType = createTypeStringSpacedArray((value: string) => {
        if (value === 'all') return ['red', 'green', 'blue'] as Color[];
        return normalizeColor(value);
      });
      expect(expandType.normalizeValue('all')).toStrictEqual(['red', 'green', 'blue']);
      expect(expandType.normalizeValue('red all')).toStrictEqual(['red', 'red', 'green', 'blue']);
    });

    test(`equal should compare arrays`, () => {
      expect(equal(['red', 'green'], ['red', 'green'])).toBe(true);
      expect(equal(['red', 'green'], ['red', 'blue'])).toBe(false);
      expect(equal(['red'], ['red', 'green'])).toBe(false);
    });

    test(`equal should handle reference equality`, () => {
      const arr: Color[] = ['red', 'green'];
      expect(equal(arr, arr)).toBe(true);
    });

    test(`equal should return false for non-array values`, () => {
      expect(equal('red green' as any, ['red', 'green'])).toBe(false);
      expect(equal(['red'], 'red' as any)).toBe(false);
    });
  });

  test(`typeNumberInRangeFactory should normalized the value in a range`, () => {
    const normalizeValueFn = typeNumberInRangeFactory(1, 3).normalizeValue;
    expect(normalizeValueFn(0)).toBe(1);
    expect(normalizeValueFn(1)).toBe(1);
    expect(normalizeValueFn(2)).toBe(2);
    expect(normalizeValueFn(3)).toBe(3);
    expect(normalizeValueFn(4)).toBe(3);
    expect(normalizeValueFn(NaN)).toBe(INVALID_VALUE);
    expect(normalizeValueFn('a' as any)).toBe(INVALID_VALUE);
    expect(normalizeValueFn(true as any)).toBe(INVALID_VALUE);
    expect(normalizeValueFn({} as any)).toBe(INVALID_VALUE);
    expect(normalizeValueFn(null as any)).toBe(INVALID_VALUE);

    const normalizeStrictFn = typeNumberInRangeFactory(1, 3, { strict: true }).normalizeValue;
    expect(normalizeStrictFn(0)).toBe(INVALID_VALUE);
    expect(normalizeStrictFn(1)).toBe(INVALID_VALUE);
    expect(normalizeStrictFn(2)).toBe(2);
    expect(normalizeStrictFn(3)).toBe(INVALID_VALUE);
    expect(normalizeStrictFn(4)).toBe(INVALID_VALUE);
    expect(normalizeValueFn(NaN)).toBe(INVALID_VALUE);
    expect(normalizeValueFn('a' as any)).toBe(INVALID_VALUE);
    expect(normalizeValueFn(true as any)).toBe(INVALID_VALUE);
    expect(normalizeValueFn({} as any)).toBe(INVALID_VALUE);
    expect(normalizeValueFn(null as any)).toBe(INVALID_VALUE);

    const normalizeNoClampFn = typeNumberInRangeFactory(1, 3, { useClamp: false }).normalizeValue;
    expect(normalizeNoClampFn(0)).toBe(INVALID_VALUE);
    expect(normalizeNoClampFn(1)).toBe(1);
    expect(normalizeNoClampFn(2)).toBe(2);
    expect(normalizeNoClampFn(3)).toBe(3);
    expect(normalizeNoClampFn(4)).toBe(INVALID_VALUE);
    expect(normalizeValueFn(NaN)).toBe(INVALID_VALUE);
    expect(normalizeValueFn('a' as any)).toBe(INVALID_VALUE);
    expect(normalizeValueFn(true as any)).toBe(INVALID_VALUE);
    expect(normalizeValueFn({} as any)).toBe(INVALID_VALUE);
    expect(normalizeValueFn(null as any)).toBe(INVALID_VALUE);

    const normalizeCombineFn = typeNumberInRangeFactory(1, 3, { strict: true, useClamp: false }).normalizeValue;
    expect(normalizeCombineFn(0)).toBe(INVALID_VALUE);
    expect(normalizeCombineFn(1)).toBe(INVALID_VALUE);
    expect(normalizeCombineFn(2)).toBe(2);
    expect(normalizeCombineFn(3)).toBe(INVALID_VALUE);
    expect(normalizeCombineFn(4)).toBe(INVALID_VALUE);
    expect(normalizeValueFn(NaN)).toBe(INVALID_VALUE);
    expect(normalizeValueFn('a' as any)).toBe(INVALID_VALUE);
    expect(normalizeValueFn(true as any)).toBe(INVALID_VALUE);
    expect(normalizeValueFn({} as any)).toBe(INVALID_VALUE);
    expect(normalizeValueFn(null as any)).toBe(INVALID_VALUE);
  });
});
