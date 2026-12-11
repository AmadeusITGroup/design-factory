import { createMatchMedia } from '@design-factory/core/services/matchMedia';
import { toAngularSignal } from '@design-factory/angular/internals';
import { assertInInjectionContext, assertNotInReactiveContext, inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformServer } from '@angular/common';

/**
 * sm breakpoint,
 * tansu signal that returns true when the viewport is at least 576px wide
 */
const sm$ = createMatchMedia('(width >= 576px)');
/**
 * md breakpoint,
 * tansu signal that returns true when the viewport is at least 768px wide
 */
const md$ = createMatchMedia('(width >= 768px)');
/**
 * lg breakpoint,
 * tansu signal that returns true when the viewport is at least 992px wide
 */
const lg$ = createMatchMedia('(width >= 992px)');
/**
 * xl breakpoint,
 * tansu signal that returns true when the viewport is at least 1200px wide
 */
const xl$ = createMatchMedia('(width >= 1200px)');
/**
 * xxl breakpoint,
 * tansu signal that returns true when the viewport is at least 1400px wide
 */
const xxl$ = createMatchMedia('(width >= 1400px)');

/**
 * Tracks the window size and returns an Angular signal that indicates whether the viewport matches the given breakpoint.
 *
 * It uses `matchMedia` under the hood to track the window size and updates the signal accordingly.
 * On the server, it returns the supplied fallback value instead of evaluating a media query.
 *
 * @remarks Call from an injection context outside any reactive computation; retain and read the returned signal reactively.
 *
 * @param breakpoint - The breakpoint to track. It can be one of 'sm', 'md', 'lg', 'xl', or 'xxl'.
 * @param serverValue - The value returned during server rendering. Defaults to `false` and is ignored in the browser.
 * @returns an Angular signal that returns true when the viewport matches the given breakpoint
 */
export const trackWindow = (breakpoint: 'sm' | 'md' | 'lg' | 'xl' | 'xxl', serverValue = false) => {
  assertNotInReactiveContext(
    trackWindow,
    'Each call creates a new media query subscription. Move the call outside of the reactive context and read the returned signal where needed.'
  );
  assertInInjectionContext(trackWindow);

  if (isPlatformServer(inject(PLATFORM_ID))) {
    return signal(serverValue).asReadonly();
  }

  switch (breakpoint) {
    case 'sm':
      return toAngularSignal(sm$);
    case 'md':
      return toAngularSignal(md$);
    case 'lg':
      return toAngularSignal(lg$);
    case 'xl':
      return toAngularSignal(xl$);
    case 'xxl':
      return toAngularSignal(xxl$);
    default:
      return signal(false).asReadonly();
  }
};
