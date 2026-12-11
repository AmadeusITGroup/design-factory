import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DF_INITIAL_TRANSITION_VARIABLE, suppressInitialTransition } from './initial-transition';

@Component({
  selector: 'df-suppress-transition-test',
  template: ``
})
class SuppressTransitionTestComponent {
  constructor() {
    suppressInitialTransition();
  }
}

@Component({
  template: `
    <df-suppress-transition-test />
    <df-suppress-transition-test />
  `,
  imports: [SuppressTransitionTestComponent]
})
class SuppressTransitionBatchTestComponent {}

describe('initial transition', () => {
  let frameCallbacks: FrameRequestCallback[];

  function isTransitionSuppressed(element: HTMLElement) {
    return element.style.getPropertyValue(DF_INITIAL_TRANSITION_VARIABLE) === 'none';
  }

  function expectTransitionRestored(element: HTMLElement) {
    expect(element.style.getPropertyValue(DF_INITIAL_TRANSITION_VARIABLE)).toBe('');
  }

  function flushFramesUntilRestored(elements: HTMLElement[]) {
    let restoringFrameCount = 0;

    while (elements.some(isTransitionSuppressed)) {
      const suppressedElementCount = elements.filter(isTransitionSuppressed).length;
      expect(frameCallbacks.length).toBeGreaterThan(0);

      frameCallbacks.shift()!(performance.now());

      if (suppressedElementCount > 0 && !elements.some(isTransitionSuppressed)) {
        restoringFrameCount++;
      }
    }

    return restoringFrameCount;
  }

  beforeEach(() => {
    frameCallbacks = [];
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      frameCallbacks.push(callback);
      return frameCallbacks.length;
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('removes the initial transition override after the next rendered animation frame', async () => {
    const fixture = TestBed.createComponent(SuppressTransitionTestComponent);
    const element = fixture.nativeElement as HTMLElement;

    expect(isTransitionSuppressed(element)).toBe(true);

    await fixture.whenStable();
    expect(flushFramesUntilRestored([element])).toBe(1);
    expectTransitionRestored(element);
  });

  it('batches multiple registered elements into one animation frame', async () => {
    const fixture = TestBed.createComponent(SuppressTransitionBatchTestComponent);
    const root = fixture.nativeElement as HTMLElement;
    const elements = Array.from(root.querySelectorAll<HTMLElement>('df-suppress-transition-test'));

    expect(elements).toHaveLength(2);
    for (const element of elements) {
      expect(isTransitionSuppressed(element)).toBe(true);
    }

    await fixture.whenStable();
    expect(flushFramesUntilRestored(elements)).toBe(1);
    for (const element of elements) {
      expectTransitionRestored(element);
    }
  });

  it('schedules another frame for elements registered after the previous batch is restored', async () => {
    const firstFixture = TestBed.createComponent(SuppressTransitionTestComponent);
    const firstElement = firstFixture.nativeElement as HTMLElement;

    await firstFixture.whenStable();
    expect(flushFramesUntilRestored([firstElement])).toBe(1);
    expectTransitionRestored(firstElement);

    const secondFixture = TestBed.createComponent(SuppressTransitionTestComponent);
    const secondElement = secondFixture.nativeElement as HTMLElement;

    expect(isTransitionSuppressed(secondElement)).toBe(true);

    await secondFixture.whenStable();
    expect(flushFramesUntilRestored([secondElement])).toBe(1);
    expectTransitionRestored(secondElement);
  });
});
