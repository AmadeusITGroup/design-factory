import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  createTransition,
  installTransitionMocks,
  restoreTransitionMocks,
  setTransitions
} from './transitions.test-utils';
import { whenTransitionsEnd } from './transitions';

describe('whenTransitionsEnd', () => {
  beforeEach(installTransitionMocks);
  afterEach(restoreTransitionMocks);

  it('waits only for matching element transitions', async () => {
    const unrelated = createTransition('opacity');
    const pseudoElement = createTransition('height', '::before');
    const matching = createTransition('height');
    setTransitions([unrelated.transition, pseudoElement.transition, matching.transition]);
    const finish = vi.fn();

    whenTransitionsEnd(document.createElement('div'), 'height', finish);

    expect(finish).not.toHaveBeenCalled();
    matching.finish();
    await Promise.resolve();
    await Promise.resolve();
    expect(finish).toHaveBeenCalledTimes(1);
  });

  it('waits for every requested property transition', async () => {
    const height = createTransition('height');
    const opacity = createTransition('opacity');
    setTransitions([height.transition, opacity.transition]);
    const finish = vi.fn();

    whenTransitionsEnd(document.createElement('div'), ['height', 'opacity'], finish);

    height.finish();
    await Promise.resolve();
    expect(finish).not.toHaveBeenCalled();
    opacity.finish();
    await Promise.resolve();
    await Promise.resolve();
    expect(finish).toHaveBeenCalledTimes(1);
  });

  it('suppresses completion after cancellation', async () => {
    const transition = createTransition('height');
    setTransitions([transition.transition]);
    const finish = vi.fn();

    const cancel = whenTransitionsEnd(document.createElement('div'), 'height', finish);
    cancel();
    transition.finish();
    await Promise.resolve();
    await Promise.resolve();

    expect(finish).not.toHaveBeenCalled();
  });

  it('finishes synchronously when getAnimations is unavailable', () => {
    Object.defineProperty(HTMLElement.prototype, 'getAnimations', {
      configurable: true,
      writable: true,
      value: undefined
    });
    const finish = vi.fn();

    whenTransitionsEnd(document.createElement('div'), 'height', finish);

    expect(finish).toHaveBeenCalledTimes(1);
  });

  it('finishes synchronously when there are no matching transitions', () => {
    setTransitions([createTransition('opacity').transition, createTransition('height', '::after').transition]);
    const finish = vi.fn();

    whenTransitionsEnd(document.createElement('div'), 'height', finish);

    expect(finish).toHaveBeenCalledTimes(1);
  });
});
