const isInertOrInvisible = (element: HTMLElement) => {
  let curElement: HTMLElement | null = element;
  while (curElement) {
    const style = getComputedStyle(curElement);
    if (curElement.inert || curElement.hidden || style.display === 'none' || style.visibility === 'hidden') {
      return true;
    }
    curElement = curElement.parentElement;
  }
  return false;
};

const checkNotDisabled = (
  element: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | HTMLButtonElement | HTMLFieldSetElement
): boolean => {
  if (element.disabled) {
    return false;
  }
  const parentFieldset = element.parentElement?.closest('fieldset');
  return parentFieldset ? checkNotDisabled(parentFieldset) : true;
};
const isFocusableOtherTags = (element: HTMLElement) => element.isContentEditable || !!element.hasAttribute('tabindex');

const isFocusableByTagName: Record<string, (element: any) => boolean> = {
  INPUT: (element: HTMLInputElement) => element.type !== 'hidden' && checkNotDisabled(element),
  SELECT: checkNotDisabled,
  TEXTAREA: checkNotDisabled,
  BUTTON: checkNotDisabled,
  A: (element: HTMLAnchorElement) => !!element.href || isFocusableOtherTags(element)
};

/**
 * Returns true if the given HTML element is programmatically focusable.
 * Warning: this is a best-effort approximation of whether the element is really focusable.
 * It may not handle all use cases accurately.
 *
 * @param element - element to test
 * @returns true if the element is programmatically focusable.
 */
export const isFocusable = (element: HTMLElement): boolean => {
  return (
    document.contains(element) &&
    !isInertOrInvisible(element) &&
    (isFocusableByTagName[element.tagName] ?? isFocusableOtherTags)(element)
  );
};

/**
 * Returns true if the element is a sequential keyboard (Tab) stop.
 * This is a best-effort approximation with the same caveats as `isFocusable`; positive tabindex ordering is not handled.
 *
 * @param element - element to test
 * @returns true if the element is a sequential keyboard (Tab) stop.
 */
export const isTabbable = (element: HTMLElement): boolean =>
  isFocusable(element) &&
  (element.tabIndex >= 0 ||
    // Per the HTML spec, tabIndex is -1 without a tabindex attribute except on links and form controls,
    // but editing hosts (editable elements whose parent isn't editable) are Tab stops; their editable descendants aren't.
    (!element.hasAttribute('tabindex') && element.isContentEditable && !element.parentElement?.isContentEditable));

/**
 * Returns all tabbable descendants of the given element.
 */
export const getTabbableElements = (element: HTMLElement): HTMLElement[] =>
  Array.from(element.querySelectorAll<HTMLElement>('*')).filter(isTabbable);

/**
 * Returns the next element in depth-first order after the given element's subtree
 * (i.e. without descending into its descendants), or null if there is none.
 *
 * @param element - element whose subtree should be skipped
 * @returns the next element after the subtree, or null.
 */
export const findNextElementSkippingSubtree = (element: HTMLElement): HTMLElement | null => {
  let curElement: HTMLElement | null = element;
  while (curElement) {
    if (curElement.nextElementSibling) {
      return curElement.nextElementSibling as HTMLElement;
    }
    curElement = curElement.parentElement;
  }
  return null;
};

/**
 * Returns the next element after the given one in depth-first (pre-order) document order,
 * or null if the given element is the last one in the document.
 *
 * @param element - element to start from
 * @returns the next element in depth-first order, or null.
 */
export const findNextElement = (element: HTMLElement): HTMLElement | null =>
  // First descend into the first child, if any; otherwise skip past this element's subtree.
  (element.firstElementChild as HTMLElement | null) ?? findNextElementSkippingSubtree(element);

/**
 * Returns the previous element before the given one in depth-first (pre-order) document order,
 * or null if the given element is the first one in the document.
 *
 * @param element - element to start from
 * @returns the previous element in depth-first order, or null.
 */
export const findPreviousElement = (element: HTMLElement): HTMLElement | null => {
  const previousSibling = element.previousElementSibling as HTMLElement | null;
  if (previousSibling) {
    // The previous element in document order is the deepest last descendant of the previous sibling.
    let curElement = previousSibling;
    while (curElement.lastElementChild) {
      curElement = curElement.lastElementChild as HTMLElement;
    }
    return curElement;
  }
  // With no previous sibling, the previous element is the parent.
  return element.parentElement;
};

/**
 * Finds the next tabbable element after the given one in document order.
 *
 * @param element - element to start from
 * @param findNextElementFn - optional function to customize element traversal order (defaults to depth-first pre-order)
 * @returns the next tabbable element, or null if none found.
 */
export const findNextTabbableElement = (
  element: HTMLElement,
  findNextElementFn: (element: HTMLElement) => HTMLElement | null = findNextElement
): HTMLElement | null => {
  let nextElement: HTMLElement | null = findNextElementFn(element);
  while (nextElement) {
    if (isTabbable(nextElement)) {
      return nextElement;
    }
    nextElement = findNextElementFn(nextElement);
  }
  return null;
};

/**
 * Finds the previous tabbable element before the given one in document order.
 *
 * @param element - element to start from
 * @param findPreviousElementFn - optional function to customize element traversal order (defaults to depth-first pre-order)
 * @returns the previous tabbable element, or null if none found.
 */
export const findPreviousTabbableElement = (
  element: HTMLElement,
  findPreviousElementFn: (element: HTMLElement) => HTMLElement | null = findPreviousElement
): HTMLElement | null => findNextTabbableElement(element, findPreviousElementFn);

const skipContainer =
  (
    findElementFn: (element: HTMLElement) => HTMLElement | null,
    container: HTMLElement,
    findElementAfterContainerFn: (container: HTMLElement) => HTMLElement | null
  ) =>
  (element: HTMLElement): HTMLElement | null => {
    const nextElement = findElementFn(element);
    return nextElement && container.contains(nextElement) ? findElementAfterContainerFn(container) : nextElement;
  };

/**
 * Finds the next tabbable element after the given one that is outside the specified container.
 */
export const findNextTabbableElementOutside = (element: HTMLElement, container: HTMLElement): HTMLElement | null =>
  findNextTabbableElement(element, skipContainer(findNextElement, container, findNextElementSkippingSubtree));

/**
 * Finds the previous tabbable element before the given one that is outside the specified container.
 */
export const findPreviousTabbableElementOutside = (element: HTMLElement, container: HTMLElement): HTMLElement | null =>
  findPreviousTabbableElement(element, skipContainer(findPreviousElement, container, findPreviousElement));
