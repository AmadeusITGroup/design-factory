import { DestroyRef, DOCUMENT, inject, Service } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationSkipped,
  NavigationStart,
  PreloadingStrategy,
  PRIMARY_OUTLET,
  Route,
  RouteConfigLoadEnd,
  Router
} from '@angular/router';
import { EMPTY, Observable, Subscription } from 'rxjs';

interface PreloadTask {
  route: Route;
  priority: boolean;
  start: () => void;
  complete: () => void;
}

function isPrimaryRoute(route: Route) {
  return route.outlet === PRIMARY_OUTLET || !route.outlet;
}

@Service()
export class DfPreloadingStrategy implements PreloadingStrategy {
  private readonly routeMap = new Map<Route, Route>();
  private readonly router = inject(Router);
  private readonly window = inject(DOCUMENT).defaultView;
  private readonly queue: PreloadTask[] = [];
  private activeTask?: PreloadTask;
  private cancelIdle?: () => void;
  private navigating = false;
  private destroyed = false;

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.navigating = true;
        this.cancelIdle?.();
        this.clearQueue();
      } else if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError ||
        event instanceof NavigationSkipped
      ) {
        this.navigating = false;
        this.schedule();
      } else if (event instanceof RouteConfigLoadEnd && this.activeTask?.route === event.route) {
        // Lazy route configs can enqueue children before their preload observable completes.
        this.finish(this.activeTask);
      }
    });
    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      this.cancelIdle?.();
      this.clearQueue();
    });
  }

  private canPreload() {
    const navigator: (Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }) | undefined =
      this.window?.navigator;
    const connection = navigator?.connection;
    return (
      !!this.window &&
      navigator?.onLine !== false &&
      !connection?.saveData &&
      !['slow-2g', '2g', '3g'].includes(connection?.effectiveType ?? '')
    );
  }

  private clearQueue() {
    for (const task of this.queue.splice(0)) {
      task.complete();
    }
  }

  private finish(task: PreloadTask) {
    if (this.activeTask === task) {
      this.activeTask = undefined;
      this.schedule();
    }
  }

  private schedule() {
    const window = this.window;
    if (!window || this.destroyed || this.navigating || this.activeTask || this.cancelIdle || !this.queue.length) {
      return;
    }

    const startLoading = () => {
      this.cancelIdle = undefined;
      if (!this.canPreload()) {
        this.clearQueue();
        return;
      }
      const task = this.queue.shift()!;
      this.activeTask = task;
      task.start();
    };

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(startLoading);
      this.cancelIdle = () => {
        window.cancelIdleCallback(id);
        this.cancelIdle = undefined;
      };
    } else {
      const id = window.setTimeout(startLoading);
      this.cancelIdle = () => {
        window.clearTimeout(id);
        this.cancelIdle = undefined;
      };
    }
  }

  private loadWhenIdle(route: Route, load: () => Observable<any>, priority: boolean): Observable<any> {
    return new Observable((subscriber) => {
      if (this.destroyed || this.navigating || !this.canPreload()) {
        subscriber.complete();
        return;
      }

      let loadSubscription: Subscription | undefined;
      const task: PreloadTask = {
        route,
        priority,
        complete: () => subscriber.complete(),
        start: () => {
          try {
            loadSubscription = load().subscribe({
              next: (value) => subscriber.next(value),
              error: () => {
                this.finish(task);
                subscriber.complete();
              },
              complete: () => {
                this.finish(task);
                subscriber.complete();
              }
            });
          } catch {
            this.finish(task);
            subscriber.complete();
          }
        }
      };
      const index = priority ? this.queue.findIndex((queued) => !queued.priority) : -1;
      this.queue.splice(index < 0 ? this.queue.length : index, 0, task);
      this.schedule();
      return () => {
        const index = this.queue.indexOf(task);
        if (index >= 0) {
          this.queue.splice(index, 1);
        }
        if (!this.queue.length) {
          this.cancelIdle?.();
        }
        loadSubscription?.unsubscribe();
        this.finish(task);
      };
    });
  }

  private prepareRouteMap() {
    // most of this code is a copy-paste of https://github.com/mgechev/ngx-quicklink/blob/0.4.7/projects/ngx-quicklink/src/lib/utils/find-path.ts
    let config = this.router.config;
    config = config.slice();
    this.routeMap.clear();
    const visited = new Set<Route>();
    while (config.length) {
      const el = config.shift();
      if (!el) {
        continue;
      }
      visited.add(el);
      const children = [...(el.children ?? []), ...((el as Route & { _loadedRoutes?: Route[] })._loadedRoutes ?? [])];
      children.forEach((r: Route) => {
        if (visited.has(r)) return;
        this.routeMap.set(r, el);
        config.push(r);
      });
    }
  }

  preload(route: Route, load: () => Observable<any>): Observable<any> {
    // Lazy-loaded routes may have been added since the map was last constructed.
    if (!this.routeMap.has(route)) {
      this.prepareRouteMap();
    }
    const currentUrl = this.router.parseUrl(this.router.url);
    const currentUrlSegments = currentUrl.root.children[PRIMARY_OUTLET]?.segments ?? [];

    // do not preload anything in demos
    if (currentUrlSegments[0]?.path === 'demos') {
      return EMPTY;
    }

    let path = '';
    let current: Route | undefined = route;

    while (current) {
      if (isPrimaryRoute(current)) {
        path = `/${current.path}${path}`;
      } else {
        path = `/(${current.outlet}:${current.path}${path})`;
      }
      current = this.routeMap.get(current);
    }

    // replace multiple slashes by a single one
    path = path.replace(/\/{2,}/g, '/');

    const lengthPath = path.split('/').length;
    const pathSplit = path.split('/');
    const priority = pathSplit[1] === currentUrlSegments[0]?.path && pathSplit[2] === currentUrlSegments[1]?.path;

    // we want to preload the first route of each "group" (foundations / components / patterns)
    if (
      [
        '/get-started/design',
        '/foundations/design-tokens/overview',
        '/components/overview',
        '/patterns/overview'
      ].includes(path)
    ) {
      return this.loadWhenIdle(route, load, priority);
    }
    // when we are in a group, we want to preload all other routes
    // since the markdown refactor, "tab" routes (like fondations/design-tokens/overview and fondations/design-tokens/typography) are not in the same chunk anymore
    // so we we want to preload only the "first" chunk, which is the overview or examples...
    if (
      lengthPath > 1 &&
      pathSplit[1] === currentUrlSegments[0]?.path &&
      (lengthPath == 3 || path.endsWith('/overview') || path.endsWith('/examples'))
    ) {
      return this.loadWhenIdle(route, load, priority);
    }
    // since the markdown refactor, "tab" routes (like components/alert/overview and components/alert/guidelines) are not in the same chunk anymore
    // the following allows to preload tab routes when one of them is active
    if (lengthPath > 3 && priority) {
      return this.loadWhenIdle(route, load, priority);
    }
    return EMPTY;
  }
}
