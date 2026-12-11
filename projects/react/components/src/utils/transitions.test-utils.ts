let originalCSSTransition: PropertyDescriptor | undefined;
let originalGetAnimations: PropertyDescriptor | undefined;
let animations: Animation[] = [];

export function installTransitionMocks(): void {
  originalCSSTransition = Object.getOwnPropertyDescriptor(globalThis, 'CSSTransition');
  originalGetAnimations = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'getAnimations');

  if (typeof CSSTransition === 'undefined') {
    Object.defineProperty(globalThis, 'CSSTransition', {
      configurable: true,
      writable: true,
      value: class MockCSSTransition {}
    });
  }

  animations = [];
  Object.defineProperty(HTMLElement.prototype, 'getAnimations', {
    configurable: true,
    writable: true,
    value: () => animations
  });
}

export function setTransitions(transitions: CSSTransition[]): void {
  animations = transitions;
}

export function createTransition(
  transitionProperty: string,
  pseudoElement: string | null = null
): { transition: CSSTransition; finish: () => void } {
  const transition = Object.create(CSSTransition.prototype) as CSSTransition;
  let resolveFinished!: () => void;
  const finished = new Promise<void>((resolve) => {
    resolveFinished = resolve;
  });

  Object.defineProperties(transition, {
    transitionProperty: { configurable: true, value: transitionProperty },
    effect: { configurable: true, value: { pseudoElement } },
    finished: { configurable: true, value: finished }
  });

  return { transition, finish: resolveFinished };
}

export function restoreTransitionMocks(): void {
  if (originalGetAnimations) {
    Object.defineProperty(HTMLElement.prototype, 'getAnimations', originalGetAnimations);
  } else {
    Reflect.deleteProperty(HTMLElement.prototype, 'getAnimations');
  }

  if (originalCSSTransition) {
    Object.defineProperty(globalThis, 'CSSTransition', originalCSSTransition);
  } else {
    Reflect.deleteProperty(globalThis, 'CSSTransition');
  }

  originalCSSTransition = undefined;
  originalGetAnimations = undefined;
  animations = [];
}
