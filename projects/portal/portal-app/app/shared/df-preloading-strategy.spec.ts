import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  DefaultUrlSerializer,
  Event as RouterEvent,
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationSkipped,
  NavigationStart,
  Route,
  RouteConfigLoadEnd,
  Router
} from '@angular/router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { finalize, merge, of, Subject } from 'rxjs';
import { DfPreloadingStrategy } from './df-preloading-strategy';

describe('DfPreloadingStrategy', () => {
  let overviewRoute: Route;
  let guidelinesRoute: Route;
  let alertRoute: Route;
  let idleCallbacks: Map<number, IdleRequestCallback>;
  let events: Subject<RouterEvent>;
  let navigator: {
    onLine: boolean;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  let requestIdleCallback: ReturnType<typeof vi.fn>;
  let cancelIdleCallback: ReturnType<typeof vi.fn>;
  let strategy: DfPreloadingStrategy;

  beforeEach(() => {
    overviewRoute = {
      path: 'overview',
      loadComponent: vi.fn()
    };
    guidelinesRoute = { path: 'guidelines', loadComponent: vi.fn() };
    alertRoute = { path: 'overview', loadComponent: vi.fn() };
    const routes: Route[] = [
      {
        path: 'components',
        children: [
          {
            path: 'accordion',
            children: [overviewRoute, guidelinesRoute]
          },
          { path: 'alert', children: [alertRoute] }
        ]
      }
    ];

    idleCallbacks = new Map();
    events = new Subject();
    navigator = { onLine: true };
    let nextId = 0;
    requestIdleCallback = vi.fn((callback: IdleRequestCallback) => {
      idleCallbacks.set(++nextId, callback);
      return nextId;
    });
    cancelIdleCallback = vi.fn((id: number) => idleCallbacks.delete(id));

    TestBed.configureTestingModule({
      providers: [
        DfPreloadingStrategy,
        {
          provide: Router,
          useValue: {
            config: routes,
            url: '/components/accordion/overview',
            parseUrl: (url: string) => new DefaultUrlSerializer().parse(url),
            events
          }
        },
        {
          provide: DOCUMENT,
          useValue: {
            defaultView: {
              requestIdleCallback,
              cancelIdleCallback,
              navigator,
              setTimeout: globalThis.setTimeout.bind(globalThis),
              clearTimeout: globalThis.clearTimeout.bind(globalThis)
            }
          }
        }
      ]
    });

    strategy = TestBed.inject(DfPreloadingStrategy);
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    vi.useRealTimers();
  });

  function runIdleCallback() {
    expect(idleCallbacks.size).toBe(1);
    const [id, callback] = [...idleCallbacks.entries()][0];
    idleCallbacks.delete(id);
    callback({ didTimeout: false, timeRemaining: () => 50 });
  }

  it('should wait for the browser to be idle before preloading a matching route', () => {
    const load = vi.fn(() => of('loaded'));
    const values: string[] = [];

    strategy.preload(overviewRoute, load).subscribe((value) => values.push(value));

    expect(requestIdleCallback).toHaveBeenCalledOnce();
    expect(load).not.toHaveBeenCalled();

    runIdleCallback();

    expect(load).toHaveBeenCalledOnce();
    expect(values).toEqual(['loaded']);
  });

  it('should cancel a pending idle preload when unsubscribed', () => {
    const load = vi.fn(() => of('loaded'));

    const subscription = strategy.preload(overviewRoute, load).subscribe();
    subscription.unsubscribe();

    expect(cancelIdleCallback).toHaveBeenCalledWith(1);
    expect(load).not.toHaveBeenCalled();
  });

  it('should not schedule routes excluded by the existing preload rules', () => {
    const unrelatedRoute: Route = {
      path: 'unrelated',
      loadComponent: vi.fn()
    };
    const load = vi.fn(() => of('loaded'));

    strategy.preload(unrelatedRoute, load).subscribe();

    expect(requestIdleCallback).not.toHaveBeenCalled();
    expect(load).not.toHaveBeenCalled();
  });

  it('should discover routes added by lazy loading after the map was constructed', () => {
    const lazyRoute: Route & { _loadedRoutes?: Route[] } = { path: 'a2ui', loadChildren: vi.fn() };
    const router = TestBed.inject(Router);
    router.config.push(lazyRoute);
    strategy.preload(overviewRoute, () => of('overview')).subscribe();
    runIdleCallback();

    const examplesRoute: Route = { path: 'examples', loadComponent: vi.fn() };
    lazyRoute._loadedRoutes = [examplesRoute];
    Object.defineProperty(router, 'url', { value: '/a2ui/overview' });
    const load = vi.fn(() => of('examples'));
    strategy.preload(examplesRoute, load).subscribe();

    runIdleCallback();
    expect(load).toHaveBeenCalledOnce();
  });

  it('should preserve non-empty parent paths in lazy-loaded route configs', () => {
    const lazyGuidelines: Route = { path: 'guidelines', loadComponent: vi.fn() };
    const lazyRoute: Route & { _loadedRoutes: Route[] } = {
      path: 'components',
      loadChildren: vi.fn(),
      _loadedRoutes: [{ path: 'button', children: [lazyGuidelines] }]
    };
    TestBed.inject(Router).config.splice(0, 1, lazyRoute);
    const load = vi.fn(() => of('guidelines'));

    strategy.preload(lazyGuidelines, load).subscribe();

    expect(requestIdleCallback).not.toHaveBeenCalled();
    expect(load).not.toHaveBeenCalled();
  });

  it('should wait for a preload to finish before scheduling the next idle callback', () => {
    const first = new Subject<string>();
    const second = vi.fn(() => of('second'));
    strategy.preload(overviewRoute, () => first).subscribe();
    strategy.preload(guidelinesRoute, second).subscribe();

    expect(requestIdleCallback).toHaveBeenCalledOnce();
    runIdleCallback();
    first.next('first');
    expect(idleCallbacks.size).toBe(0);
    expect(second).not.toHaveBeenCalled();

    first.complete();
    runIdleCallback();
    expect(second).toHaveBeenCalledOnce();
  });

  it.each([
    '/components/accordion/overview',
    '/components;mode=compact/accordion/overview',
    '/components/accordion;mode=compact/overview',
    '/components/accordion/overview?mode=compact#details'
  ])('should prioritize the current page tabs over other components at %s', (url) => {
    Object.defineProperty(TestBed.inject(Router), 'url', { value: url });
    const order: string[] = [];
    strategy.preload(alertRoute, () => of(order.push('alert'))).subscribe();
    strategy.preload(guidelinesRoute, () => of(order.push('guidelines'))).subscribe();

    runIdleCallback();
    expect(order).toEqual(['guidelines']);
    runIdleCallback();
    expect(order).toEqual(['guidelines', 'alert']);
  });

  it('should discard queued work and stop scheduling preloads during navigation', () => {
    const load = vi.fn(() => of('loaded'));
    const complete = vi.fn();
    strategy.preload(overviewRoute, load).subscribe({ complete });
    events.next(new NavigationStart(1, '/components/alert'));

    expect(cancelIdleCallback).toHaveBeenCalledWith(1);
    expect(complete).toHaveBeenCalledOnce();
    strategy.preload(guidelinesRoute, load).subscribe();
    expect(idleCallbacks.size).toBe(0);
    expect(load).not.toHaveBeenCalled();

    events.next(new NavigationEnd(1, '/components/alert', '/components/alert/overview'));
    expect(idleCallbacks.size).toBe(0);
    strategy.preload(overviewRoute, load).subscribe();
    runIdleCallback();
    expect(load).toHaveBeenCalledOnce();
  });

  it.each([
    new NavigationCancel(1, '/components/alert', 'cancelled'),
    new NavigationError(1, '/components/alert', new Error('failed')),
    new NavigationSkipped(1, '/components/alert', 'skipped')
  ])('should resume scheduling after $constructor.name', (event) => {
    events.next(new NavigationStart(1, '/components/alert'));
    events.next(event);
    const load = vi.fn(() => of('loaded'));
    strategy.preload(overviewRoute, load).subscribe();
    runIdleCallback();
    expect(load).toHaveBeenCalledOnce();
  });

  it('should let an active import finish without starting another during navigation', () => {
    const first = new Subject<string>();
    const values: string[] = [];
    const second = vi.fn(() => of('second'));
    strategy.preload(overviewRoute, () => first).subscribe((value) => values.push(value));
    runIdleCallback();
    strategy.preload(guidelinesRoute, second).subscribe();

    events.next(new NavigationStart(1, '/components/alert'));
    first.next('first');
    first.complete();

    expect(values).toEqual(['first']);
    expect(idleCallbacks.size).toBe(0);
    expect(second).not.toHaveBeenCalled();
  });

  it.each([
    { onLine: false },
    { onLine: true, connection: { saveData: true } },
    ...['slow-2g', '2g', '3g'].map((effectiveType) => ({ onLine: true, connection: { effectiveType } }))
  ])('should skip preloading on constrained connections: %j', (connection) => {
    Object.assign(navigator, connection);
    const load = vi.fn(() => of('loaded'));
    const complete = vi.fn();
    strategy.preload(overviewRoute, load).subscribe({ complete });

    expect(complete).toHaveBeenCalledOnce();
    expect(requestIdleCallback).not.toHaveBeenCalled();
    expect(load).not.toHaveBeenCalled();
  });

  it('should recheck the connection before starting queued work', () => {
    navigator.connection = { effectiveType: '4g' };
    const load = vi.fn(() => of('loaded'));
    const complete = vi.fn();
    strategy.preload(overviewRoute, load).subscribe({ complete });
    navigator.connection.saveData = true;

    runIdleCallback();
    expect(load).not.toHaveBeenCalled();
    expect(complete).toHaveBeenCalledOnce();
  });

  it('should not let an unsubscribed queued task block later tasks', () => {
    const cancelled = vi.fn(() => of('cancelled'));
    const next = vi.fn(() => of('next'));
    const subscription = strategy.preload(overviewRoute, cancelled).subscribe();
    strategy.preload(guidelinesRoute, next).subscribe();
    subscription.unsubscribe();

    runIdleCallback();
    expect(cancelled).not.toHaveBeenCalled();
    expect(next).toHaveBeenCalledOnce();
  });

  it('should not let an unsubscribed active task block later tasks', () => {
    const teardown = vi.fn();
    const first = new Subject<string>();
    const next = vi.fn(() => of('next'));
    const subscription = strategy.preload(overviewRoute, () => first.pipe(finalize(teardown))).subscribe();
    strategy.preload(guidelinesRoute, next).subscribe();
    runIdleCallback();

    subscription.unsubscribe();

    expect(teardown).toHaveBeenCalledOnce();
    runIdleCallback();
    expect(next).toHaveBeenCalledOnce();
  });

  it('should complete failed preloads without cancelling other queued work', () => {
    const error = vi.fn();
    const complete = vi.fn();
    const first = new Subject();
    const next = vi.fn(() => of('next'));
    merge(
      strategy.preload(overviewRoute, () => first),
      strategy.preload(guidelinesRoute, () => {
        throw new Error('failed');
      }),
      strategy.preload(alertRoute, next)
    ).subscribe({ error, complete });

    runIdleCallback();
    first.error(new Error('failed'));
    runIdleCallback();
    runIdleCallback();
    expect(error).not.toHaveBeenCalled();
    expect(complete).toHaveBeenCalledOnce();
    expect(next).toHaveBeenCalledOnce();
  });

  it('should allow recursively preloaded children to run after their route config loads', () => {
    overviewRoute.loadChildren = vi.fn();
    delete overviewRoute.loadComponent;
    const configLoaded = new Subject<void>();
    const child = vi.fn(() => of('child'));
    const complete = vi.fn();
    strategy
      .preload(overviewRoute, () => {
        events.next(new RouteConfigLoadEnd(overviewRoute));
        return merge(configLoaded, strategy.preload(guidelinesRoute, child));
      })
      .subscribe({ complete });

    runIdleCallback();
    runIdleCallback();
    expect(child).toHaveBeenCalledOnce();
    configLoaded.complete();
    expect(complete).toHaveBeenCalledOnce();
  });

  it('should fall back to a timer when requestIdleCallback is unavailable', () => {
    vi.useFakeTimers();
    const window = TestBed.inject(DOCUMENT).defaultView!;
    Object.defineProperty(window, 'requestIdleCallback', { value: undefined });
    // Bind after installing fake timers.
    window.setTimeout = globalThis.setTimeout.bind(globalThis);
    window.clearTimeout = globalThis.clearTimeout.bind(globalThis);
    const load = vi.fn(() => of('loaded'));
    strategy.preload(overviewRoute, load).subscribe();
    expect(load).not.toHaveBeenCalled();
    vi.runAllTimers();
    expect(load).toHaveBeenCalledOnce();
  });

  it('should cancel pending idle work when destroyed', () => {
    const complete = vi.fn();
    const load = vi.fn(() => of('loaded'));
    strategy.preload(overviewRoute, load).subscribe({ complete });
    TestBed.resetTestingModule();

    expect(idleCallbacks.size).toBe(0);
    expect(complete).toHaveBeenCalledOnce();
    expect(load).not.toHaveBeenCalled();
  });
});
