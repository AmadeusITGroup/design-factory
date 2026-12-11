import { createElement, createRef } from 'react';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { mergeRefs } from './refs';

afterEach(cleanup);

describe('mergeRefs', () => {
  it('returns undefined when there are no refs', () => {
    expect(mergeRefs()).toBeUndefined();
  });

  it('returns a single ref unchanged', () => {
    const ref = createRef<HTMLDivElement>();
    expect(mergeRefs(ref)).toBe(ref);
  });

  it('assigns and clears object and function refs', () => {
    const objectRef = createRef<HTMLDivElement>();
    const functionRef = vi.fn();
    const { unmount } = render(createElement('div', { ref: mergeRefs(objectRef, functionRef) }));
    const element = objectRef.current;

    expect(element).toBeInstanceOf(HTMLDivElement);
    expect(functionRef).toHaveBeenLastCalledWith(element);

    unmount();

    expect(objectRef.current).toBeNull();
    expect(functionRef).toHaveBeenLastCalledWith(null);
  });
});
