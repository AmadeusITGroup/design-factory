import { derived, ReadableSignal } from '@amadeus-it-group/tansu';

/**
 * Creates a debounced readable signal from a source signal.
 *
 * @template T - The type of the signal value
 * @param source$ - The source readable signal to debounce
 * @param delay - The debounce delay in milliseconds, or a function that returns the delay based on the value. If the delay is negative, the value is emitted immediately without debouncing.
 * @param initialValue - The initial value of the debounced signal (defaults to the source signal's current value)
 * @returns A readable signal that emits values from the source signal after the specified delay
 */
export const debounceSignal = <T>(
  source$: ReadableSignal<T>,
  delay: number | ((value: T) => number),
  initialValue: T = source$()
): ReadableSignal<T> =>
  derived(
    source$,
    (value, set) => {
      const delayValue = typeof delay === 'function' ? delay(value) : delay;
      if (delayValue >= 0) {
        const timeout = setTimeout(() => set(value), delayValue);
        return () => clearTimeout(timeout);
      } else {
        set(value);
        return undefined;
      }
    },
    initialValue
  );
