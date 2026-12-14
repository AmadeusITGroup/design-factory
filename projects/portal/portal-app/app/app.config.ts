import {
  ApplicationConfig,
  inject,
  provideBrowserGlobalErrorListeners,
  provideAppInitializer,
  PLATFORM_ID
} from '@angular/core';
import {
  Router,
  TitleStrategy,
  provideRouter,
  withRouterConfig,
  withViewTransitions,
  withComponentInputBinding,
  withPreloading,
  RouterFeatures,
  isActive
} from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import routes from './root-routing';
import { CustomTitleStrategy } from './shared/custom-title-strategy.service';
import { DfPreloadingStrategy } from './shared/df-preloading-strategy';
import {
  EDIT_URL,
  LAYOUT_ACTIONS_PROVIDER,
  LAYOUT_EDIT_PAGE_PROVIDER,
  BANNER_IMAGE_RESOLVER
} from '@design-factory/df-portal-common';
import { dfLayoutActionsProvider, dfBannerImageResolver, dfLayoutEditPageProvideFactory } from './layout.config';
import { provideDfThemeService, DfThemeService } from '@design-factory/angular/theme';
import { DfDemoThemeService } from './app.theme-service';
import { provideFragmentScrolling } from './services/scrolling.service';
import { isPlatformBrowser } from '@angular/common';
import { provideSignalFormsConfig } from '@angular/forms/signals';
import { provideClientHydration } from '@angular/platform-browser';

// This constant is defined at build time (see angular.json and pr-build.yml).
declare const GITHUB_EDIT_URL: string;
declare const NAMESPACE: boolean;

export const appConfig = (isPortal = true, { hydrate = true } = {}): ApplicationConfig => {
  const routerFeatures: RouterFeatures[] = [
    withRouterConfig({
      onSameUrlNavigation: 'reload',
      paramsInheritanceStrategy: 'always'
    }),
    withComponentInputBinding()
  ];
  if (isPortal) {
    routerFeatures.push(withPreloading(DfPreloadingStrategy));
    routerFeatures.push(
      withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: ({ transition }) => {
          const router = inject(Router);
          const targetUrl = router.currentNavigation()!.finalUrl!;

          // Skip transition if only fragment or query params change
          const isTargetRouteCurrent = isActive(targetUrl, router, {
            paths: 'exact',
            matrixParams: 'exact',
            fragment: 'ignored',
            queryParams: 'ignored'
          });
          if (isTargetRouteCurrent()) {
            transition.skipTransition();
          }
        }
      })
    );
  }
  return {
    providers: [
      provideHttpClient(),
      provideBrowserGlobalErrorListeners(),
      provideRouter(routes, ...routerFeatures),
      {
        provide: EDIT_URL,
        useValue: GITHUB_EDIT_URL + '/projects/portal/portal-app/pages'
      },
      {
        provide: LAYOUT_ACTIONS_PROVIDER,
        useValue: dfLayoutActionsProvider
      },
      {
        provide: BANNER_IMAGE_RESOLVER,
        useValue: dfBannerImageResolver
      },
      {
        provide: LAYOUT_EDIT_PAGE_PROVIDER,
        useFactory: dfLayoutEditPageProvideFactory
      },
      {
        provide: TitleStrategy,
        useClass: CustomTitleStrategy
      },
      ...(hydrate ? [provideClientHydration()] : []),
      provideFragmentScrolling(),
      { provide: DfThemeService, useClass: DfDemoThemeService },
      provideDfThemeService(),
      provideAppInitializer(() => {
        if (NAMESPACE && isPlatformBrowser(inject(PLATFORM_ID))) {
          document.body.classList.add(`design-factory-v2`);
        }
      }),
      provideSignalFormsConfig({
        classes: {
          'is-invalid': ({ state }) => state().invalid() && state().touched()
        }
      })
    ]
  };
};
