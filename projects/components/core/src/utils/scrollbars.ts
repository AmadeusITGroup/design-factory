import { noop } from './func';

const hideScrollbars = () => {
  const scrollbarWidth = Math.abs(window.innerWidth - document.documentElement.clientWidth);
  const body = document.body;
  const bodyStyle = body.style;
  const properties = ['overflow-x', 'overflow-y'];
  if (scrollbarWidth > 0) {
    properties.push('padding-right');
  }
  const originalStyles = properties.map(
    (property) => [property, bodyStyle.getPropertyValue(property), bodyStyle.getPropertyPriority(property)] as const
  );
  if (scrollbarWidth > 0) {
    const actualPadding = parseFloat(window.getComputedStyle(body).paddingRight);
    bodyStyle.paddingRight = `${actualPadding + scrollbarWidth}px`;
  }
  bodyStyle.overflow = 'hidden';
  return () => {
    for (const [property, value, priority] of originalStyles) {
      bodyStyle.setProperty(property, value, priority);
    }
  };
};

let lockCount = 0;
let restoreScrollbars = noop;

/**
 * Locks scrolling on the document body. The first lock hides the scrollbars and compensates for their width.
 *
 * @returns An idempotent release function. The original styles are restored when the last lock is released.
 */
export const lockBodyScroll = (): (() => void) => {
  if (typeof window === 'undefined') {
    return noop;
  }
  if (lockCount === 0) {
    restoreScrollbars = hideScrollbars();
  }
  lockCount++;

  let released = false;
  return () => {
    if (!released) {
      released = true;
      if (--lockCount === 0) {
        restoreScrollbars();
        restoreScrollbars = noop;
      }
    }
  };
};
