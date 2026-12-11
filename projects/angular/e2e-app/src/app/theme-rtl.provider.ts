import { computed, effect, inject, provideAppInitializer } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { ActivatedRoute, NavigationStart, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';

export const provideThemeRTL = () =>
  provideAppInitializer(() => {
    const { documentElement } = inject(DOCUMENT);
    const { queryParams, snapshot } = inject(ActivatedRoute);
    const router = inject(Router);

    const params = toSignal(queryParams, { initialValue: snapshot.queryParams });
    const theme = computed(() => (params()['theme'] === 'dark' ? 'dark' : 'light'));
    const rtl = computed(() => (params()['rtl'] === '1' ? 'rtl' : 'ltr'));

    effect(() => {
      documentElement.setAttribute('data-df-theme', theme());
      documentElement.setAttribute('dir', rtl());
    });

    router.events
      .pipe(
        filter((event) => event instanceof NavigationStart),
        map(({ url }) => url)
      )
      .subscribe((url) => {
        const force = url === '/' || url.startsWith('/demo') || url.startsWith('/legacy');
        documentElement.querySelector('body')!.classList.toggle('design-factory-v2', force);
      });
  });
