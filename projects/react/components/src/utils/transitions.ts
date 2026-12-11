/** Waits for the element's own CSS transitions on `properties`, ignoring unrelated animations. Returns a cancel function. */
export function whenTransitionsEnd(
  element: HTMLElement,
  properties: string | readonly string[],
  finish: () => void
): () => void {
  const names = typeof properties === 'string' ? [properties] : properties;

  if (typeof element.getAnimations !== 'function' || typeof CSSTransition === 'undefined') {
    finish();
    return () => {};
  }

  const transitions = element
    .getAnimations()
    .filter(
      (animation): animation is CSSTransition =>
        animation instanceof CSSTransition &&
        names.includes(animation.transitionProperty) &&
        !(animation.effect as KeyframeEffect | null)?.pseudoElement
    );

  if (transitions.length === 0) {
    finish();
    return () => {};
  }

  let cancelled = false;
  void Promise.allSettled(transitions.map((transition) => transition.finished)).then(() => {
    if (!cancelled) {
      finish();
    }
  });

  return () => {
    cancelled = true;
  };
}
