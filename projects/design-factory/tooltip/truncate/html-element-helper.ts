/**
 * @param element the HTML element
 * @returns whether the element is overflowing
 */
export function hasOverflow(element: HTMLElement): boolean {
  return hasOverflowX(element) || hasOverflowY(element);
}

/**
 * @param element the HTML element
 * @returns whether the element is overflowing horizontally
 */
export function hasOverflowX(element: HTMLElement): boolean {
  return element.offsetWidth < element.scrollWidth;
}

/**
 * @param element the HTML element
 * @returns whether the element is overflowing vertically
 */
export function hasOverflowY(element: HTMLElement): boolean {
  return element.offsetHeight < element.scrollHeight;
}
