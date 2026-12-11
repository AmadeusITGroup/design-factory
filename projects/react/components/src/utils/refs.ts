import type { Ref } from 'react';

/** Combines React refs into one ref. */
export function mergeRefs<T>(...refs: (Ref<T> | undefined)[]): Ref<T> | undefined {
  const definedRefs = refs.filter((ref): ref is Exclude<Ref<T>, null> => ref != null);
  if (definedRefs.length === 0) return undefined;
  if (definedRefs.length === 1) return definedRefs[0];

  return (value) => {
    for (const ref of definedRefs) assignRef(ref, value);
  };
}

function assignRef<T>(ref: Exclude<Ref<T>, null>, value: T | null): void {
  if (typeof ref === 'function') ref(value);
  else (ref as { current: T | null }).current = value;
}
