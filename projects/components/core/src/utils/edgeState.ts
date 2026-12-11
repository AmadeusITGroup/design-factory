import type { ReadableSignal, WritableSignal } from '@amadeus-it-group/tansu';
import { asWritable, computed, writable } from '@amadeus-it-group/tansu';

export interface EdgeState<Source extends string = string> extends WritableSignal<boolean> {
  /**
   * Skips the next update from a source when it matches the provided value.
   *
   * @param source - The source signal to skip the next matching update from.
   * @param value - The value to skip.
   */
  skipNextSourceValue: (source: Source, value: boolean) => void;
}

/**
 * Creates an edge-triggered boolean state from multiple input signals.
 *
 * Unlike a simple `computed(() => a() || b())`, this tracks which input signal
 * last changed and adopts its value. This enables a "dismissed" state: an imperative
 * `set(false)` hides the output even while some inputs remain `true`, and the next
 * edge (any input changing) overrides the imperative value.
 *
 * @param sources - Boolean signals to track. The output follows whichever one last changed.
 * @param guard - Optional signal that forces the output to `false` while truthy (e.g. `disabled$`).
 * @return A writable signal that can be set imperatively, but also updates on edges of the input signals.
 */
export const createEdgeState = <const Sources extends Record<string, ReadableSignal<boolean>>>(
  sources: Sources,
  guard?: ReadableSignal<boolean>
): EdgeState<keyof Sources & string> => {
  type Source = keyof Sources & string;
  const sourceList = Object.entries(sources).map(([name, signal]) => ({
    name,
    signal,
    current: false,
    previous: false
  }));
  const sourceByName = new Map(sourceList.map((source) => [source.name, source]));
  let prevTrigger = { value: false };
  const trigger$ = writable(prevTrigger);
  let state = false;

  const state$ = computed(() => {
    for (const source of sourceList) {
      source.current = source.signal();
    }
    const t = trigger$();

    if (guard?.()) {
      state = false;
    } else {
      const changed = sourceList.find((source) => source.current !== source.previous);
      if (changed !== undefined) {
        state = changed.current;
      } else if (t !== prevTrigger) {
        state = t.value;
      }
    }

    for (const source of sourceList) {
      source.previous = source.current;
    }
    prevTrigger = t;
    return state;
  });

  return asWritable(state$, {
    set: (v: boolean) => trigger$.set({ value: v }),
    skipNextSourceValue: (source: Source, value: boolean) => {
      sourceByName.get(source)!.previous = value;
    }
  });
};
