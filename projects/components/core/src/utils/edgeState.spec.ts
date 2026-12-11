import { describe, test, expect, beforeEach } from 'vitest';
import { writable } from '@amadeus-it-group/tansu';
import type { WritableSignal } from '@amadeus-it-group/tansu';
import { createEdgeState, type EdgeState } from './edgeState';

describe('createEdgeState', () => {
  let a$: WritableSignal<boolean>;
  let b$: WritableSignal<boolean>;
  let state$: WritableSignal<boolean>;
  let values: boolean[];
  let unsubscribe: () => void;

  beforeEach(() => {
    a$ = writable(false);
    b$ = writable(false);
    values = [];
    return () => {
      unsubscribe?.();
    };
  });

  function subscribe() {
    unsubscribe = state$.subscribe((v) => values.push(v));
  }

  describe('with a single input', () => {
    beforeEach(() => {
      state$ = createEdgeState({ a: a$ });
      subscribe();
    });

    test('initial value is false when input is false', () => {
      expect(values).toEqual([false]);
    });

    test('follows the input signal on change', () => {
      a$.set(true);
      expect(values).toEqual([false, true]);
      a$.set(false);
      expect(values).toEqual([false, true, false]);
    });

    test('does not emit when input is set to same value', () => {
      a$.set(false);
      expect(values).toEqual([false]);
    });
  });

  describe('with multiple inputs', () => {
    beforeEach(() => {
      state$ = createEdgeState({ a: a$, b: b$ });
      subscribe();
    });

    test('follows whichever input last changed', () => {
      a$.set(true);
      expect(values).toEqual([false, true]);
      b$.set(true);
      expect(values).toEqual([false, true]);
      a$.set(false);
      expect(values).toEqual([false, true, false]);
    });

    test('becomes true when second input turns on after first turned off', () => {
      a$.set(true);
      a$.set(false);
      b$.set(true);
      expect(values).toEqual([false, true, false, true]);
    });
  });

  describe('imperative set (dismissal)', () => {
    beforeEach(() => {
      state$ = createEdgeState({ a: a$, b: b$ });
      subscribe();
    });

    test('imperative set(false) dismisses while inputs remain true', () => {
      a$.set(true);
      expect(values).toEqual([false, true]);
      state$.set(false);
      expect(values).toEqual([false, true, false]);
    });

    test('next edge overrides imperative dismissal', () => {
      a$.set(true);
      state$.set(false);
      b$.set(true);
      expect(values).toEqual([false, true, false, true]);
    });

    test('imperative set(true) turns state on regardless of inputs', () => {
      state$.set(true);
      expect(values).toEqual([false, true]);
    });

    test('setting same imperative value twice does not emit duplicate', () => {
      state$.set(true);
      state$.set(true);
      expect(values).toEqual([false, true]);
    });
  });

  describe('guard signal', () => {
    let guard$: WritableSignal<boolean>;

    beforeEach(() => {
      guard$ = writable(false);
      state$ = createEdgeState({ a: a$ }, guard$);
      subscribe();
    });

    test('forces output to false while guard is truthy', () => {
      a$.set(true);
      expect(values).toEqual([false, true]);
      guard$.set(true);
      expect(values).toEqual([false, true, false]);
    });

    test('guard blocks imperative set(true)', () => {
      guard$.set(true);
      state$.set(true);
      expect(values).toEqual([false]);
    });

    test('lifting guard does not restore state without a new input edge', () => {
      a$.set(true);
      guard$.set(true);
      guard$.set(false);
      // no input edge occurred, so state stays false even though a$ is true
      expect(values).toEqual([false, true, false]);
    });

    test('input edge after guard is lifted updates state normally', () => {
      a$.set(true);
      guard$.set(true);
      guard$.set(false);
      // a$ is still true, toggle it to create a new edge
      a$.set(false);
      a$.set(true);
      expect(values).toEqual([false, true, false, true]);
    });
  });

  describe('initial true input', () => {
    test('starts true when an input is already true', () => {
      a$ = writable(true);
      state$ = createEdgeState({ a: a$ });
      subscribe();
      expect(values).toEqual([true]);
    });

    test('starts false when input is true but guard is also true', () => {
      a$ = writable(true);
      const guard$ = writable(true);
      state$ = createEdgeState({ a: a$ }, guard$);
      subscribe();
      expect(values).toEqual([false]);
    });
  });

  describe('skipNextSourceValue', () => {
    let edge$: EdgeState<'a' | 'b'>;

    beforeEach(() => {
      edge$ = createEdgeState({ a: a$, b: b$ });
      state$ = edge$;
      subscribe();
    });

    test('suppresses the next matching input change from triggering an edge', () => {
      edge$.skipNextSourceValue('a', true);
      a$.set(true);
      expect(values).toEqual([false]);
    });

    test('does not affect a subsequent change on the same input', () => {
      edge$.skipNextSourceValue('a', true);
      a$.set(true);
      // absorbed; state stayed false (no re-emit of same value)
      a$.set(false);
      a$.set(true);
      expect(values).toEqual([false, true]);
    });

    test('only affects the ignored input, not others', () => {
      edge$.skipNextSourceValue('a', true);
      a$.set(true);
      b$.set(true);
      expect(values).toEqual([false, true]);
    });

    test('suppresses a transition to false as well', () => {
      a$.set(true);
      expect(values).toEqual([false, true]);
      edge$.skipNextSourceValue('a', false);
      a$.set(false);
      expect(values).toEqual([false, true]);
    });

    test('imperative set still works after skipNextSourceValue', () => {
      edge$.skipNextSourceValue('a', true);
      a$.set(true);
      edge$.set(true);
      expect(values).toEqual([false, true]);
    });
  });
});
