import {
  ApplicationConfig,
  ApplicationRef,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners
} from '@angular/core';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay, withNoIncrementalHydration } from '@angular/platform-browser';

import { provideThemeRTL } from './theme-rtl.provider';
import { filter, firstValueFrom } from 'rxjs';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideClientHydration(withEventReplay(), withNoIncrementalHydration()),
    provideThemeRTL(),
    provideAppInitializer(() => {
      if (typeof window !== 'undefined') {
        const applicationRef = inject(ApplicationRef);
        const whenStable = () => firstValueFrom(applicationRef.isStable.pipe(filter(Boolean)));
        (window as any).__e2eWhenStable = whenStable;
        const router = inject(Router);
        (window as any).__e2eNavigate = async (url: string) => {
          if (router.url === url) {
            await whenStable();
            return true;
          }
          const navigated = await router.navigateByUrl(url);
          await whenStable();
          return navigated;
        };
      }
    })
  ]
};
