import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DfScrollSpyService } from './scrollspy.service';

class MockIntersectionObserver {
  static instances: MockIntersectionObserver[] = [];

  readonly observe = vi.fn();
  readonly disconnect = vi.fn();

  constructor(
    readonly callback: IntersectionObserverCallback,
    readonly options?: IntersectionObserverInit
  ) {
    MockIntersectionObserver.instances.push(this);
  }

  trigger(entries: IntersectionObserverEntry[]): void {
    this.callback(entries, this as unknown as IntersectionObserver);
  }
}

describe('DfScrollSpyService', () => {
  let animationFrames: FrameRequestCallback[];

  const appendFragment = (id: string): HTMLElement => {
    const fragment = document.createElement('section');
    fragment.id = id;
    document.body.append(fragment);
    return fragment;
  };

  const createService = (): DfScrollSpyService => TestBed.inject(DfScrollSpyService);

  const mockScrollTo = () => {
    const scrollTo = vi.fn();
    Object.defineProperty(document.documentElement, 'scrollTo', { configurable: true, value: scrollTo });
    return scrollTo;
  };

  beforeEach(() => {
    MockIntersectionObserver.instances = [];
    animationFrames = [];
    vi.stubGlobal('CSS', { escape: (value: string) => value });
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      animationFrames.push(callback);
      return animationFrames.length;
    });
    TestBed.configureTestingModule({ providers: [DfScrollSpyService] });
  });

  afterEach(() => {
    document.body.replaceChildren();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('starts an observer with the default document root', () => {
    createService().start();

    expect(MockIntersectionObserver.instances).toHaveLength(1);
    expect(MockIntersectionObserver.instances[0].options).toEqual({ root: document });
  });

  it('passes observer options to the IntersectionObserver', () => {
    const root = document.createElement('div');

    createService().start({ root, rootMargin: '1px', threshold: [0.5] });

    expect(MockIntersectionObserver.instances[0].options).toEqual({
      root,
      rootMargin: '1px',
      threshold: [0.5]
    });
  });

  it('observes fragments registered before start and in start options', () => {
    const one = appendFragment('one');
    const two = appendFragment('two');
    const service = createService();

    service.observe(one);
    service.observe('two');
    service.start({ fragments: [one, 'two'] });

    const observer = MockIntersectionObserver.instances[0];
    expect(observer.observe).toHaveBeenCalledTimes(2);
    expect(observer.observe).toHaveBeenCalledWith(one);
    expect(observer.observe).toHaveBeenCalledWith(two);
  });

  it('does not observe a fragment twice and re-observes the remaining fragments after removal', () => {
    const one = appendFragment('one');
    const two = appendFragment('two');
    const service = createService();

    service.start();
    const observer = MockIntersectionObserver.instances[0];
    service.observe(one);
    service.observe(one);
    service.observe(two);
    service.unobserve(two);

    expect(observer.observe).toHaveBeenCalledTimes(3);
    expect(observer.disconnect).toHaveBeenCalledOnce();
    expect(observer.observe).toHaveBeenLastCalledWith(one);
  });

  it('uses a custom processChanges callback to update the active fragment', () => {
    const service = createService();

    service.start({
      processChanges: (_state, changeActive) => changeActive('custom')
    });
    MockIntersectionObserver.instances[0].trigger([]);

    expect(service.active()).toBe('custom');
  });

  it('resets the active fragment and disconnects when stopped', () => {
    const service = createService();
    service.start({
      processChanges: (_state, changeActive) => changeActive('one')
    });
    MockIntersectionObserver.instances[0].trigger([]);
    service.stop();

    expect(service.active()).toBe('');
    expect(MockIntersectionObserver.instances[0].disconnect).toHaveBeenCalledOnce();
  });

  it('uses configured and per-call scroll behavior', () => {
    const fragment = appendFragment('one');
    const scrollTo = mockScrollTo();
    const service = createService();

    service.start({ scrollBehavior: 'auto' });
    service.scrollTo(fragment.id);
    service.scrollTo(fragment, { behavior: 'smooth' });

    expect(scrollTo).toHaveBeenNthCalledWith(1, { top: 0, behavior: 'auto' });
    expect(scrollTo).toHaveBeenNthCalledWith(2, { top: 0, behavior: 'smooth' });
  });

  it('does not publish the active fragment from a superseded scroll request', () => {
    appendFragment('one');
    appendFragment('two');
    mockScrollTo();
    const service = createService();
    service.start();

    service.scrollTo('one');
    service.scrollTo('two');

    while (animationFrames.length) {
      animationFrames.shift()!(performance.now());
    }

    expect(service.active()).toBe('two');
  });
});
