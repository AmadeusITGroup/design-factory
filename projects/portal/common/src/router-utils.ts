import { computed, inject, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Data, NavigationEnd, Route, Router } from '@angular/router';
import { concat, distinctUntilChanged, filter, map, Observable, of, shareReplay, switchMap } from 'rxjs';
import { RouteMetadata } from './types';

const onRouterNavigation = () => {
  const router = inject(Router);
  return concat(
    of(router),
    router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => router)
    )
  );
};

const getPrimaryOutlet = (route: ActivatedRoute): ActivatedRoute | undefined =>
  route.children.find((child) => child.outlet === 'primary');

const primaryOutletRoute = () => {
  const activatedRoute = inject(ActivatedRoute);
  return onRouterNavigation().pipe(
    map(() => {
      let route = activatedRoute;
      let childRoute: ActivatedRoute | undefined = route;
      while (childRoute) {
        route = childRoute;
        childRoute = getPrimaryOutlet(route);
      }
      return route;
    }),
    distinctUntilChanged(),
    shareReplay(1)
  );
};

export const primaryOutletData = <Metadata extends Data>() => {
  const route = primaryOutletRoute();
  const data = toSignal(route.pipe(switchMap((route) => route.data as Observable<Partial<Metadata>>)), {
    requireSync: true
  });
  const title = toSignal(route.pipe(switchMap((route) => route.title)), { requireSync: true });
  return { title, data };
};

export const siblings = (titleField: string) => {
  const activatedRoute = inject(ActivatedRoute);
  return toSignal(
    onRouterNavigation().pipe(
      map(() => {
        const primaryOutlet = getPrimaryOutlet(activatedRoute);
        const snapshot = primaryOutlet?.snapshot;
        if (!primaryOutlet || !snapshot) {
          // even though it is not mentioned in the type,
          // primaryOutlet.snapshot can be undefined (when navigation is not yet finished)
          return [];
        }
        const baseURL = snapshot.url.map((segment) => segment.path);
        const routes: Route[] = primaryOutlet.routeConfig?.children ?? [];
        return routes
          .filter((route) => !route.redirectTo && !!route.path && !route.data?.['hidden'])
          .map((route) => {
            const path = route.path!;
            return {
              title: route?.data?.[titleField] ?? path[0].toUpperCase() + path.slice(1).replace(/-/g, ' '),
              path: [...baseURL, path].join('/')
            };
          });
      })
    ),
    { requireSync: true }
  );
};

export const routerUrl = () => toSignal(onRouterNavigation().pipe(map((router) => router.url)), { requireSync: true });

const findSubRoute = (segments: string[], routes: Route[]): Route[] | null | string => {
  if (segments.length === 0) {
    return [];
  }
  const firstSegment = segments[0];
  for (let i = 0, l = routes.length; i < l; i++) {
    const route = routes[i];
    if (route.path === firstSegment || route.path === '**' || route.path === '') {
      const nextSegments = route.path === firstSegment ? segments.slice(1) : segments;
      if (route.pathMatch === 'full' && nextSegments.length !== 0) {
        continue;
      }
      if (typeof route.redirectTo === 'string') {
        return route.redirectTo;
      }
      const subRoute = findSubRoute(nextSegments, route.children ?? (route as any)._loadedRoutes ?? []);
      if (typeof subRoute === 'string') {
        return subRoute.startsWith('/') || nextSegments === segments ? subRoute : `${firstSegment}/${subRoute}`;
      }
      if (subRoute !== null) {
        return [route, ...subRoute];
      }
    }
  }
  return null;
};

export const linkToMetadata = <Metadata extends Data = Data>(link: Signal<string | undefined>) => {
  const router = inject(Router);
  return computed((): RouteMetadata<Metadata> => {
    const url = link();
    const metadata: Partial<Metadata> = {};
    let title = undefined;
    let routePath: Route[] | null | undefined | string = url;
    while (typeof routePath === 'string') {
      const parsedUrl = router.parseUrl(routePath);
      const segments = parsedUrl.root.children['primary']?.segments.map((segment) => segment.path) ?? [];
      routePath = findSubRoute(segments, router.config);
    }
    if (routePath) {
      for (const route of routePath) {
        if (route.data) {
          Object.assign(metadata, route.data);
        }
        if (typeof route.title == 'string') {
          title = route.title;
        }
      }
    }
    return {
      title,
      data: metadata
    };
  });
};
