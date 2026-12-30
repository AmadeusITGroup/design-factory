import { promiseFromStore } from '../../utils/internal/promise';
import { attachDirectiveAndClick } from '../components.spec-utils';
import { type CarouselWidget, type CarouselState, createCarousel } from './carousel';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

describe(`Carousel`, () => {
  let carousel: CarouselWidget;
  let state: CarouselState;

  beforeEach(() => {
    carousel = createCarousel();
    return carousel.state$.subscribe((newState) => {
      state = newState;
    });
  });

  test(`should create carousel with a default state`, () => {
    expect(state).toMatchObject({
      activeSlide: 0,
      animation: true,
      ariaNextLabel: 'Next slide',
      ariaPrevLabel: 'Previous slide',
      autoplayInterval: 0,
      canScrollNext: false,
      canScrollPrev: false,
      playing: true,
      rotating: false,
      slideCount: 0,
      direction: undefined,
      initialized: false,
      scrolling: false,
      selectedScrollSnap: 0
    });
  });

  test(`does not allow to attach the carousel directive twice`, () => {
    const node1 = document.createElement('div');
    const container = document.createElement('div');
    node1.appendChild(container);
    const node2 = document.createElement('div');
    carousel.directives.root(node1);
    expect(() => carousel.directives.root(node2)).toThrow(
      'Only one Embla directive can be attached per carousel widget !'
    );
  });

  test(`changes the active slide before Embla is initialized`, () => {
    const onActiveSlideChange = vi.fn();
    carousel.patch({ onActiveSlideChange });
    const slides = [0, 1, 2].map((index) =>
      carousel.directives.slide(document.createElement('div'), { id: `dfId-${index}`, index })
    );
    expect(state).toMatchObject({ slideCount: 3, canScrollPrev: false, canScrollNext: true });

    carousel.api.scrollNext();
    expect(state).toMatchObject({ activeSlide: 1, canScrollPrev: true, canScrollNext: true });
    expect(onActiveSlideChange).toHaveBeenLastCalledWith(1);

    carousel.api.scrollTo(5);
    expect(state).toMatchObject({ activeSlide: 2, canScrollNext: false });

    carousel.patch({ loop: true });
    carousel.api.scrollNext();
    expect(state.activeSlide).toBe(0);
    slides.forEach((slide) => slide?.destroy?.());
    expect(state.slideCount).toBe(0);
  });

  test(`keeps an out of range active slide on the last slide when the slides register`, () => {
    carousel.patch({ activeSlide: 5 });
    const elements = [0, 1, 2].map(() => document.createElement('div'));
    const slides = elements.map((element, index) => carousel.directives.slide(element, { id: `dfId-${index}`, index }));
    expect(state.activeSlide).toBe(2);
    expect(elements.map((element) => element.hasAttribute('inert'))).toEqual([true, true, false]);
    slides.forEach((slide) => slide?.destroy?.());
  });

  test(`keeps the initial slide with autoplay when the slides register one by one`, async () => {
    const viewport = document.createElement('div');
    viewport.style.width = '200px';
    const container = document.createElement('div');
    container.style.display = 'flex';
    viewport.appendChild(container);
    document.body.appendChild(viewport);
    const elements = [0, 1, 2].map(() => {
      const slide = document.createElement('div');
      slide.style.flex = '0 0 100%';
      container.appendChild(slide);
      return slide;
    });

    carousel.patch({ activeSlide: 2, autoplayInterval: 100 });
    const root = carousel.directives.root(viewport);
    const slides = elements.map((element, index) => {
      const slide = carousel.directives.slide(element, { id: `dfId-${index}`, index });
      return slide;
    });
    await promiseFromStore(carousel.stores.initialized$).promise;
    await new Promise((resolve) => requestAnimationFrame(resolve));

    expect(state.activeSlide).toBe(2);
    root?.destroy?.();
    slides.forEach((slide) => slide?.destroy?.());
    document.body.removeChild(viewport);
  });

  describe(`with directives attached`, () => {
    let instance: { destroy?: () => void } | void;
    let slideInstances: ({ destroy?: () => void } | void)[];
    let viewport: HTMLDivElement;
    let container: HTMLDivElement;
    let slides: HTMLDivElement[];

    beforeEach(async () => {
      viewport = document.createElement('div');
      viewport.style.width = '200px';
      viewport.style.height = '100px';
      viewport.style.overflowX = 'hidden';
      // The real mouse must not interfere: only the pointer events dispatched by the tests reach the carousel
      viewport.style.pointerEvents = 'none';

      container = document.createElement('div');
      container.style.display = 'flex';
      container.style.height = '100%';

      viewport.appendChild(container);

      slideInstances = [];
      slides = [];

      for (let i = 0; i < 3; i++) {
        const slide = document.createElement('div');
        slide.style.flex = '0 0 100%';
        slide.style.minWidth = '0';
        slides.push(slide);
        const slideContent = document.createElement('div');
        slideContent.style.width = '100%';
        slideContent.style.height = '100%';
        slideContent.textContent = `Slide ${i}`;
        slide.appendChild(slideContent);
        container.appendChild(slide);
        slideInstances.push(carousel.directives.slide(slide, { id: `dfId-${i}`, index: i }));
      }
      document.body.appendChild(viewport);
      instance = carousel.directives.root(viewport);
      await promiseFromStore(carousel.stores.initialized$).promise;
    });

    afterEach(() => {
      instance?.destroy?.();
      slideInstances.forEach((slide) => slide?.destroy?.());
      document.body.removeChild(viewport);
    });

    test(`should have a default state`, () => {
      expect(state).toMatchObject({
        canScrollNext: true,
        canScrollPrev: false,
        direction: undefined,
        initialized: true,
        scrolling: false,
        selectedScrollSnap: 0
      });
    });

    test(`no plugins in options means no plugins in api`, () => {
      expect(carousel.api.plugins()).toEqual({});
    });

    test(`should scroll to slides with slideNext and slidePrev`, () => {
      attachDirectiveAndClick(carousel.directives.scrollNext);
      expect(state).toMatchObject({
        canScrollNext: true,
        canScrollPrev: true,
        direction: undefined,
        initialized: true,
        scrolling: false,
        selectedScrollSnap: 1
      });

      attachDirectiveAndClick(carousel.directives.scrollNext);
      expect(state).toMatchObject({
        canScrollNext: false,
        canScrollPrev: true,
        direction: undefined,
        initialized: true,
        scrolling: false,
        selectedScrollSnap: 2
      });

      attachDirectiveAndClick(carousel.directives.scrollPrev);
      expect(state).toMatchObject({
        canScrollNext: true,
        canScrollPrev: true,
        direction: undefined,
        initialized: true,
        scrolling: false,
        selectedScrollSnap: 1
      });
    });

    test(`removing a slide will update the state accordingly`, async () => {
      slideInstances.pop()?.destroy?.();
      container.removeChild(slides.pop()!);
      // Wait for the mutation observer to trigger
      await Promise.resolve();

      expect(state).toMatchObject({
        canScrollNext: true,
        canScrollPrev: false,
        direction: undefined,
        initialized: true,
        scrolling: false,
        selectedScrollSnap: 0
      });
    });

    test(`updating the loop option will allow to scroll prev on first slide`, () => {
      carousel.patch({ loop: true });
      expect(state).toMatchObject({
        canScrollNext: true,
        canScrollPrev: true,
        direction: undefined,
        initialized: true,
        scrolling: false,
        selectedScrollSnap: 0
      });

      attachDirectiveAndClick(carousel.directives.scrollPrev);
      expect(state).toMatchObject({
        canScrollNext: true,
        canScrollPrev: true,
        direction: undefined,
        initialized: true,
        scrolling: false,
        selectedScrollSnap: 2
      });
    });

    test(`passes watchDrag to Embla`, () => {
      carousel.patch({ watchDrag: false });
      expect(carousel.api.emblaApi()?.internalEngine().options.watchDrag).toBe(false);
    });

    test(`follows Embla in activeSlide and emits the changes`, () => {
      const onActiveSlideChange = vi.fn();
      carousel.patch({ onActiveSlideChange });

      attachDirectiveAndClick(carousel.directives.scrollNext);
      expect(state.activeSlide).toBe(1);
      expect(onActiveSlideChange).toHaveBeenLastCalledWith(1);
    });

    test(`scrolls Embla when activeSlide is patched, without emitting the change`, () => {
      const onActiveSlideChange = vi.fn();
      carousel.patch({ onActiveSlideChange });

      carousel.patch({ activeSlide: 2 });
      expect(state).toMatchObject({ activeSlide: 2, selectedScrollSnap: 2, canScrollNext: false });
      expect(onActiveSlideChange).not.toHaveBeenCalled();
    });

    test(`starts on activeSlide`, async () => {
      instance?.destroy?.();
      expect(viewport.classList.contains('df-carousel-ready')).toBe(false);
      carousel.patch({ activeSlide: 2 });
      instance = carousel.directives.root(viewport);
      expect(viewport.classList.contains('df-carousel-ready')).toBe(true);
      await promiseFromStore(carousel.stores.initialized$).promise;
      expect(state).toMatchObject({ activeSlide: 2, selectedScrollSnap: 2 });
    });

    test(`follows the direction of the page unless it is set`, async () => {
      expect(viewport.hasAttribute('dir')).toBe(false);
      expect(carousel.api.emblaApi()?.internalEngine().options.direction).toBe('ltr');

      instance?.destroy?.();
      viewport.style.direction = 'rtl';
      instance = carousel.directives.root(viewport);
      await promiseFromStore(carousel.stores.initialized$).promise;
      expect(carousel.api.emblaApi()?.internalEngine().options.direction).toBe('rtl');

      viewport.style.direction = '';
      carousel.patch({ direction: 'rtl' });
      expect(viewport.getAttribute('dir')).toBe('rtl');
      expect(carousel.api.emblaApi()?.internalEngine().options.direction).toBe('rtl');
    });

    test(`keeps the dir attribute of the root element unless a direction is set`, async () => {
      instance?.destroy?.();
      viewport.setAttribute('dir', 'rtl');
      instance = carousel.directives.root(viewport);
      await promiseFromStore(carousel.stores.initialized$).promise;
      expect(viewport.getAttribute('dir')).toBe('rtl');
      expect(carousel.api.emblaApi()?.internalEngine().options.direction).toBe('rtl');

      carousel.patch({ direction: 'ltr' });
      expect(viewport.getAttribute('dir')).toBe('ltr');
      carousel.patch({ direction: undefined });
      expect(viewport.hasAttribute('dir')).toBe(false);
    });

    test(`sets the slide attributes`, () => {
      expect(slides.map((slide) => slide.getAttribute('role'))).toEqual(['tabpanel', 'tabpanel', 'tabpanel']);
      expect(slides.map((slide) => slide.getAttribute('aria-label'))).toEqual(['1 of 3', '2 of 3', '3 of 3']);
      expect(slides.map((slide) => slide.hasAttribute('inert'))).toEqual([false, true, true]);
      expect(slides.some((slide) => slide.hasAttribute('tabindex'))).toBe(false);
    });

    test(`navigates with the keyboard on the tabs`, () => {
      const tabList = document.createElement('div');
      viewport.appendChild(tabList);
      carousel.directives.tabList(tabList);
      const tabs = [0, 1, 2].map((index) => {
        const tab = document.createElement('button');
        tabList.appendChild(tab);
        carousel.directives.tabIndicator(tab, { index, id: `dfId-${index}` });
        return tab;
      });
      const press = (target: HTMLElement, key: string) =>
        target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));

      // Outside of the tabs, changing the slide would make the focused element inert
      press(slides[0], 'ArrowRight');
      expect(state.activeSlide).toBe(0);

      tabs[0].focus();
      press(tabs[0], 'ArrowRight');
      expect(state.activeSlide).toBe(1);
      expect(document.activeElement).toBe(tabs[1]);

      press(tabs[1], 'End');
      expect(state.activeSlide).toBe(2);
      expect(document.activeElement).toBe(tabs[2]);
      expect(tabs.map((tab) => tab.getAttribute('aria-selected'))).toEqual(['false', 'false', 'true']);
      expect(tabs.map((tab) => tab.getAttribute('tabindex'))).toEqual(['-1', '-1', '0']);

      press(tabs[2], 'ArrowRight');
      expect(state.activeSlide).toBe(0);
      press(tabs[0], 'ArrowLeft');
      expect(state.activeSlide).toBe(2);

      carousel.patch({ direction: 'rtl' });
      press(tabs[2], 'ArrowRight');
      expect(state.activeSlide).toBe(1);
    });

    describe(`autoplay`, () => {
      const mouse = (type: 'pointerenter' | 'pointerleave', pointerType = 'mouse') =>
        viewport.dispatchEvent(new PointerEvent(type, { pointerType }));

      beforeEach(() => {
        vi.useFakeTimers();
      });

      afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
      });

      test(`pauses the rotation while a mouse is over the carousel, not after a tap`, async () => {
        carousel.patch({ autoplayInterval: 100 });

        mouse('pointerenter', 'touch');
        await vi.advanceTimersByTimeAsync(100);
        expect(state.activeSlide).toBe(1);

        mouse('pointerenter');
        await vi.advanceTimersByTimeAsync(500);
        expect(state.activeSlide).toBe(1);

        mouse('pointerleave');
        await vi.advanceTimersByTimeAsync(100);
        expect(state.activeSlide).toBe(2);
      });

      test(`does not restart when the mouse leaves a carousel that was paused`, async () => {
        carousel.patch({ autoplayInterval: 100 });
        carousel.api.pause();

        mouse('pointerenter');
        mouse('pointerleave');
        await vi.advanceTimersByTimeAsync(500);
        expect(state.activeSlide).toBe(0);
      });

      test(`stays paused when a slide change handler pauses the rotation`, async () => {
        carousel.patch({ autoplayInterval: 100, onActiveSlideChange: () => carousel.api.pause() });

        await vi.advanceTimersByTimeAsync(100);
        expect(state.activeSlide).toBe(1);
        expect(state.playing).toBe(false);
        await vi.advanceTimersByTimeAsync(500);
        expect(state.activeSlide).toBe(1);
      });

      test(`announces the slides while the mouse pauses the rotation`, () => {
        const containerInstance = carousel.directives.container(container);
        carousel.patch({ autoplayInterval: 100 });
        expect(container.getAttribute('aria-live')).toBe('off');

        mouse('pointerenter');
        expect(container.getAttribute('aria-live')).toBe('polite');

        mouse('pointerleave');
        expect(container.getAttribute('aria-live')).toBe('off');
        containerInstance?.destroy?.();
      });

      test(`follows the reduced motion preference while rotating`, async () => {
        const mediaQuery = Object.assign(new EventTarget(), { matches: false });
        vi.spyOn(window, 'matchMedia').mockReturnValue(mediaQuery as unknown as MediaQueryList);
        // The preference is read when the root directive is attached
        instance?.destroy?.();
        instance = carousel.directives.root(viewport);
        await vi.advanceTimersByTimeAsync(0);
        carousel.patch({ autoplayInterval: 100 });
        const scrollNext = vi.spyOn(carousel.api.emblaApi()!, 'scrollNext');

        await vi.advanceTimersByTimeAsync(100);
        expect(scrollNext).toHaveBeenLastCalledWith(false);

        mediaQuery.matches = true;
        mediaQuery.dispatchEvent(Object.assign(new Event('change'), { matches: true }));
        await vi.advanceTimersByTimeAsync(100);
        expect(scrollNext).toHaveBeenLastCalledWith(true);
      });

      test(`rotates without animation when animation is disabled`, async () => {
        carousel.patch({ autoplayInterval: 100, animation: false });
        const scrollNext = vi.spyOn(carousel.api.emblaApi()!, 'scrollNext');

        await vi.advanceTimersByTimeAsync(100);
        expect(scrollNext).toHaveBeenCalledWith(true);
      });

      test(`keeps rotating after Embla is re-initialized`, async () => {
        carousel.api.pause();
        carousel.patch({ autoplayInterval: 100 });
        carousel.api.play();
        carousel.patch({ loop: true });

        await vi.advanceTimersByTimeAsync(100);
        expect(state.activeSlide).toBe(1);
      });

      test(`rotates the slides with autoplay until it is paused`, async () => {
        const containerInstance = carousel.directives.container(container);
        carousel.patch({ autoplayInterval: 100 });
        expect(state.rotating).toBe(true);
        expect(container.getAttribute('aria-live')).toBe('off');

        await vi.advanceTimersByTimeAsync(99);
        expect(state.activeSlide).toBe(0);
        await vi.advanceTimersByTimeAsync(1);
        expect(state.activeSlide).toBe(1);

        carousel.api.pause();
        expect(state).toMatchObject({ playing: false, rotating: false });
        expect(container.getAttribute('aria-live')).toBe('polite');
        await vi.advanceTimersByTimeAsync(500);
        expect(state.activeSlide).toBe(1);

        carousel.api.play();
        expect(state.rotating).toBe(true);
        containerInstance?.destroy?.();
      });

      describe(`rotation button`, () => {
        let rotationButton: HTMLButtonElement;
        let rotationInstance: ReturnType<typeof carousel.directives.rotationButton>;

        beforeEach(() => {
          rotationButton = document.createElement('button');
          viewport.appendChild(rotationButton);
          rotationInstance = carousel.directives.rotationButton(rotationButton);
          carousel.patch({ autoplayInterval: 100 });
        });

        afterEach(() => {
          rotationInstance?.destroy?.();
          rotationButton.remove();
        });

        test(`stops and starts the rotation and names the action`, async () => {
          expect(rotationButton.getAttribute('aria-label')).toBe('Stop automatic slide show');

          rotationButton.click();
          expect(state.playing).toBe(false);
          expect(rotationButton.getAttribute('aria-label')).toBe('Start automatic slide show');
          await vi.advanceTimersByTimeAsync(500);
          expect(state.activeSlide).toBe(0);

          rotationButton.click();
          expect(state.rotating).toBe(true);
          expect(rotationButton.getAttribute('aria-label')).toBe('Stop automatic slide show');
        });

        test(`uses the labels of the configuration`, () => {
          carousel.patch({ ariaPlayLabel: 'Play', ariaPauseLabel: 'Pause' });
          expect(rotationButton.getAttribute('aria-label')).toBe('Pause');
          rotationButton.click();
          expect(rotationButton.getAttribute('aria-label')).toBe('Play');
        });

        test(`keeps the rotation when the keyboard focus enters the button, not another element`, () => {
          const other = document.createElement('button');
          viewport.appendChild(other);

          rotationButton.focus();
          expect(state.rotating).toBe(true);

          other.focus();
          expect(state.rotating).toBe(false);
          other.remove();
        });
      });
    });

    test(`keeps the selected indicator focusable on any element`, () => {
      const indicator = document.createElement('div');
      const instance = carousel.directives.tabIndicator(indicator, { index: 0, id: 'dfId-0' });
      expect(indicator.getAttribute('tabindex')).toBe('0');
      instance?.destroy?.();
    });

    test(`follows a change of the inherited direction when Embla re-initializes`, () => {
      expect(carousel.api.emblaApi()!.internalEngine().options.direction).toBe('ltr');

      viewport.style.direction = 'rtl';
      carousel.api.emblaApi()!.reInit();

      expect(carousel.api.emblaApi()!.internalEngine().options.direction).toBe('rtl');
    });

    test(`follows a change of the dir attribute of the page`, async () => {
      document.body.dir = 'rtl';
      try {
        // The attribute observer runs in a microtask queued by the change
        await Promise.resolve();
        expect(carousel.api.emblaApi()!.internalEngine().options.direction).toBe('rtl');
      } finally {
        document.body.removeAttribute('dir');
      }
    });

    test(`keeps the requested slide when Embla is re-initialized while the carousel is hidden`, () => {
      carousel.patch({ activeSlide: 2 });
      expect(carousel.api.emblaApi()!.selectedScrollSnap()).toBe(2);

      viewport.style.display = 'none';
      carousel.patch({ watchDrag: false });
      expect(state.activeSlide).toBe(2);

      viewport.style.display = '';
      carousel.api.emblaApi()!.reInit();
      expect(state.activeSlide).toBe(2);
      expect(carousel.api.emblaApi()!.selectedScrollSnap()).toBe(2);
    });

    test(`formats the slide label`, () => {
      expect(state.ariaSlideLabel(1, 3)).toBe('2 of 3');
    });

    test(`using tabindicator directive to scroll to last slide`, () => {
      attachDirectiveAndClick(carousel.directives.tabIndicator, { index: 2, id: 'dfId-2' });

      expect(state).toMatchObject({
        canScrollNext: false,
        canScrollPrev: true,
        direction: undefined,
        initialized: true,
        scrolling: false,
        selectedScrollSnap: 2
      });
    });
  });
});
