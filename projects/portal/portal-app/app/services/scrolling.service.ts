import { DOCUMENT, effect, inject, provideAppInitializer } from '@angular/core';
import { NAVIGATION } from './navigation.service';
import { ViewportScroller } from '@angular/common';

/**
 * Provides scrolling to fragment behavior after the successful router navigation.
 */
export const provideFragmentScrolling = () =>
  provideAppInitializer(() => {
    const viewportScroller = inject(ViewportScroller);
    const navigation = inject(NAVIGATION);
    const document = inject(DOCUMENT);

    effect(() => {
      const { segments, fragment } = navigation();
      if (fragment) {
        // using normal scrolling behavior for demos
        if (segments[0] === 'demos') {
          viewportScroller.scrollToAnchor(fragment);
        }
        // custom behavior for portal; runs when 'NAVIGATION' signal changes after `NavigationEnd` event
        else {
          requestAnimationFrame(() => {
            document.getElementById(`anchor-${fragment}`)?.scrollIntoView(true);
            document.getElementById(fragment)?.scrollIntoView(true);
          });
        }
      }
    });
  });
