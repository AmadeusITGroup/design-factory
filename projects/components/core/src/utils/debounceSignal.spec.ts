import { writable } from '@amadeus-it-group/tansu';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { debounceSignal } from './debounceSignal';

describe('debounceSignal', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    return () => vi.useRealTimers();
  });

  test('uses source signal current value as default initial value', () => {
    const source$ = writable(42);
    const debounced$ = debounceSignal(source$, 100);
    const values: number[] = [];
    const unsubscribe = debounced$.subscribe((v) => values.push(v));
    expect(values).toEqual([42]);
    unsubscribe();
  });

  test('uses custom initial value', () => {
    const source$ = writable(42);
    const debounced$ = debounceSignal(source$, 100, 0);
    const values: number[] = [];
    const unsubscribe = debounced$.subscribe((v) => values.push(v));
    expect(values).toEqual([0]);
    unsubscribe();
  });

  test('debounces value emission with fixed delay', () => {
    const source$ = writable(1);
    const values: number[] = [];
    const debounced$ = debounceSignal(source$, 100);
    const unsubscribe = debounced$.subscribe((v) => values.push(v));
    expect(values).toEqual([1]);

    source$.set(2);
    expect(values).toEqual([1]);

    vi.advanceTimersByTime(99);
    expect(values).toEqual([1]);

    vi.advanceTimersByTime(1);
    expect(values).toEqual([1, 2]);
    unsubscribe();
  });

  test('only emits the last value when multiple changes happen within delay', () => {
    const source$ = writable(1);
    const values: number[] = [];
    const debounced$ = debounceSignal(source$, 100);
    const unsubscribe = debounced$.subscribe((v) => values.push(v));
    expect(values).toEqual([1]);

    source$.set(2);
    vi.advanceTimersByTime(50);
    source$.set(3);
    vi.advanceTimersByTime(50);
    source$.set(4);
    vi.advanceTimersByTime(100);
    expect(values).toEqual([1, 4]);
    unsubscribe();
  });

  test('emits each value if enough time passes between changes', () => {
    const source$ = writable(1);
    const values: number[] = [];
    const debounced$ = debounceSignal(source$, 100);
    const unsubscribe = debounced$.subscribe((v) => values.push(v));
    expect(values).toEqual([1]);

    source$.set(2);
    vi.advanceTimersByTime(100);
    expect(values).toEqual([1, 2]);

    source$.set(3);
    vi.advanceTimersByTime(100);
    expect(values).toEqual([1, 2, 3]);
    unsubscribe();
  });

  test('emits immediately with negative delay', () => {
    const source$ = writable(1);
    const values: number[] = [];
    const debounced$ = debounceSignal(source$, -1);
    const unsubscribe = debounced$.subscribe((v) => values.push(v));
    expect(values).toEqual([1]);

    source$.set(2);
    expect(values).toEqual([1, 2]);

    source$.set(3);
    expect(values).toEqual([1, 2, 3]);
    unsubscribe();
  });

  test('delay of 0 still debounces asynchronously', () => {
    const source$ = writable(1);
    const values: number[] = [];
    const debounced$ = debounceSignal(source$, 0);
    const unsubscribe = debounced$.subscribe((v) => values.push(v));
    expect(values).toEqual([1]);

    source$.set(2);
    expect(values).toEqual([1]);

    vi.advanceTimersByTime(1);
    expect(values).toEqual([1, 2]);
    unsubscribe();
  });

  test('supports function delay based on value', () => {
    const source$ = writable(1);
    const values: number[] = [];
    const delayFn = (value: number) => value * 50;
    const debounced$ = debounceSignal(source$, delayFn);
    const unsubscribe = debounced$.subscribe((v) => values.push(v));
    expect(values).toEqual([1]);

    source$.set(2);
    vi.advanceTimersByTime(99);
    expect(values).toEqual([1]);
    vi.advanceTimersByTime(1);
    expect(values).toEqual([1, 2]);

    source$.set(4);
    vi.advanceTimersByTime(199);
    expect(values).toEqual([1, 2]);
    vi.advanceTimersByTime(1);
    expect(values).toEqual([1, 2, 4]);
    unsubscribe();
  });

  test('function delay returning negative value emits immediately', () => {
    const source$ = writable(1);
    const values: number[] = [];
    const delayFn = (value: number) => (value > 2 ? -1 : 100);
    const debounced$ = debounceSignal(source$, delayFn);
    const unsubscribe = debounced$.subscribe((v) => values.push(v));
    expect(values).toEqual([1]);

    source$.set(2);
    expect(values).toEqual([1]);
    vi.advanceTimersByTime(100);
    expect(values).toEqual([1, 2]);

    source$.set(5);
    expect(values).toEqual([1, 2, 5]);
    unsubscribe();
  });

  test('clears previous timeout when source changes before it fires', () => {
    const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout');
    const source$ = writable(1);
    const debounced$ = debounceSignal(source$, 100);
    const unsubscribe = debounced$.subscribe(() => {});

    source$.set(2);
    clearTimeoutSpy.mockClear();

    source$.set(3);
    expect(clearTimeoutSpy).toHaveBeenCalled();

    unsubscribe();
    clearTimeoutSpy.mockRestore();
  });

  test('clears timeout on unsubscribe', () => {
    const clearTimeoutSpy = vi.spyOn(globalThis, 'clearTimeout');
    const source$ = writable(1);
    const debounced$ = debounceSignal(source$, 100);
    const unsubscribe = debounced$.subscribe(() => {});

    source$.set(2);
    clearTimeoutSpy.mockClear();

    unsubscribe();
    expect(clearTimeoutSpy).toHaveBeenCalled();

    clearTimeoutSpy.mockRestore();
  });
});
