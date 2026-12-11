import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { routes as FoundationsRoutes } from './foundations/foundationsPage-routing';
import { routes as ComponentsRoutes } from './components/componentsPage-routing';
import { routes as PatternsRoutes } from './patterns/patternsPage-routing';
import { routes as WhatsNewRoutes } from './whats-new/whats-new-routing';
import { routes as AllAboutRoutes } from './all-about/all-about-routing';
import { routes as GetStartedRoutes } from './get-started/get-started-routing';

export default [
  {
    path: '',
    component: AppComponent,
    children: [
      { path: '', loadComponent: () => import('./home/home.component') },
      // 'AI' is the top-level section; A2UI is its first sidenav group.
      // Redirect the section root to the A2UI overview until other AI groups land.
      { path: 'ai', pathMatch: 'full', redirectTo: 'a2ui/overview' },
      // Lazy-loaded so provideDfA2UI and the A2UI renderer stay out of the initial
      // bundle; the chunk (routes + provider) loads only when an a2ui/** route is hit.
      { path: 'a2ui', loadChildren: () => import('./a2ui/a2uiPage-routing').then((m) => m.routes) },
      ...FoundationsRoutes,
      ...ComponentsRoutes,
      ...PatternsRoutes,
      ...WhatsNewRoutes,
      ...AllAboutRoutes,
      ...GetStartedRoutes,
      {
        path: '**',
        redirectTo: ({ url }) => {
          // when we have a fallback from a release url, we want to do a full redirect to the correct release page index.html
          if (url.length > 1 && url[0].path === 'releases') {
            const releaseUrl = `${url[0].path}/${url[1].path}`;
            window.location.href = releaseUrl;
            return '/';
          } else {
            return '/';
          }
        }
      }
    ]
  }
] satisfies Routes;
