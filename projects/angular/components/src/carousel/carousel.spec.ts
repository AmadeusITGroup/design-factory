import { Component, computed, signal, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { DfCarousel, DfCarouselSlide } from './carousel';
import { injectDfCarouselConfig, provideDfCarouselConfig } from './carousel.config';

@Component({
  imports: [DfCarousel, DfCarouselSlide],
  // DF tokens are not loaded in unit tests, and the slide position uses the gap token
  styles: 'df-carousel { --df-spacing-5: 1rem; }',
  template: `
    <df-carousel
      #carousel
      aria-label="Offers"
      [animation]="animation()"
      [loop]="loop()"
      [autoplayInterval]="autoplayInterval()"
      [disableSwipe]="disableSwipe()"
      [(activeSlide)]="activeSlide"
    >
      @for (slide of slides(); track slide) {
        <df-carousel-slide
          [captionTitle]="captions() && slide < 2 ? 'Title ' + slide : undefined"
          [captionDescription]="captions() && slide < 2 ? 'Description ' + slide : undefined"
          >Slide {{ slide }}</df-carousel-slide
        >
      }
    </df-carousel>
  `
})
class CarouselHost {
  readonly carousel = viewChild.required<DfCarousel>('carousel');
  readonly slides = signal([0, 1, 2]);
  readonly animation = signal<boolean | undefined>(false);
  readonly loop = signal(false);
  readonly autoplayInterval = signal(0);
  readonly disableSwipe = signal(false);
  readonly activeSlide = signal(0);
  readonly captions = signal(false);
}

// Embla emits its init event in a timeout, then the carousel registers its listeners in an effect
async function emblaInitialized(fixture: ComponentFixture<unknown>) {
  await fixture.whenStable();
  await new Promise((resolve) => setTimeout(resolve));
  await fixture.whenStable();
}

describe('DfCarousel', () => {
  let fixture: ComponentFixture<CarouselHost>;
  let host: CarouselHost;
  let element: HTMLElement;

  const carouselElement = () => element.querySelector('df-carousel') as HTMLElement;
  const slideElements = () => Array.from(element.querySelectorAll<HTMLElement>('df-carousel-slide'));
  const indicatorButtons = () => Array.from(element.querySelectorAll<HTMLButtonElement>('.df-carousel-indicator'));
  const activeSlides = () => slideElements().map((slide) => !slide.hasAttribute('inert'));
  const emblaApi = () => host.carousel()['widget'].api.emblaApi();

  beforeEach(() => {
    fixture = TestBed.createComponent(CarouselHost);
    host = fixture.componentInstance;
    element = fixture.nativeElement;
  });

  it('renders a labelled region with tabbed slides', async () => {
    host.loop.set(true);
    await emblaInitialized(fixture);

    const carousel = carouselElement();
    expect(carousel.getAttribute('role')).toBe('region');
    expect(carousel.getAttribute('aria-roledescription')).toBe('carousel');
    expect(carousel.getAttribute('aria-label')).toBe('Offers');

    const slides = slideElements();
    expect(slides.map((slide) => slide.getAttribute('role'))).toEqual(['tabpanel', 'tabpanel', 'tabpanel']);
    expect(slides.map((slide) => slide.getAttribute('aria-label'))).toEqual(['1 of 3', '2 of 3', '3 of 3']);
    expect(activeSlides()).toEqual([true, false, false]);

    expect(element.querySelector('.df-carousel-indicators')?.getAttribute('role')).toBe('tablist');
    const tabs = indicatorButtons();
    expect(tabs.map((tab) => tab.getAttribute('aria-selected'))).toEqual(['true', 'false', 'false']);
    expect(tabs.map((tab) => tab.getAttribute('tabindex'))).toEqual(['0', '-1', '-1']);
    expect(tabs[1].getAttribute('aria-controls')).toBe(slides[1].id);
    expect(tabs[1].getAttribute('aria-label')).toBe('Go to slide 2');

    expect(element.querySelector('.df-carousel-prev')?.getAttribute('aria-label')).toBe('Previous slide');
    expect(element.querySelector('.df-carousel-next')?.getAttribute('aria-label')).toBe('Next slide');
  });

  it('always shows the indicators and hides the arrows with one slide', async () => {
    host.slides.set([0]);
    await emblaInitialized(fixture);
    expect(element.querySelector('.df-carousel-prev')).toBeNull();
    expect(indicatorButtons()).toHaveLength(1);
  });

  it('hides the previous arrow on the first slide and the next arrow on the last slide without loop', async () => {
    await emblaInitialized(fixture);
    expect(element.querySelector('.df-carousel-prev')).toBeNull();
    expect(element.querySelector('.df-carousel-next')).not.toBeNull();

    host.activeSlide.set(2);
    await fixture.whenStable();
    expect(element.querySelector('.df-carousel-prev')).not.toBeNull();
    expect(element.querySelector('.df-carousel-next')).toBeNull();

    host.loop.set(true);
    await fixture.whenStable();
    expect(element.querySelector('.df-carousel-next')).not.toBeNull();
  });

  it('moves the focus to the opposite arrow when the focused arrow is removed at an edge', async () => {
    await emblaInitialized(fixture);
    const next = element.querySelector<HTMLButtonElement>('.df-carousel-next')!;
    next.focus();
    next.click();
    await fixture.whenStable();
    expect(document.activeElement).toBe(next);

    next.click();
    await fixture.whenStable();
    expect(element.querySelector('.df-carousel-next')).toBeNull();
    expect(document.activeElement).toBe(element.querySelector('.df-carousel-prev'));

    const prev = element.querySelector<HTMLButtonElement>('.df-carousel-prev')!;
    prev.click();
    prev.click();
    await fixture.whenStable();
    expect(element.querySelector('.df-carousel-prev')).toBeNull();
    expect(document.activeElement).toBe(element.querySelector('.df-carousel-next'));
  });

  it('shows the slide at activeSlide on the first render', async () => {
    host.activeSlide.set(2);
    await fixture.whenStable();
    expect(activeSlides()).toEqual([false, false, true]);

    await emblaInitialized(fixture);
    expect(activeSlides()).toEqual([false, false, true]);
  });

  it('updates activeSlide with the public methods', async () => {
    await emblaInitialized(fixture);

    host.carousel().prev();
    await fixture.whenStable();
    expect(host.activeSlide()).toBe(0);

    host.carousel().next();
    await fixture.whenStable();
    expect(host.activeSlide()).toBe(1);

    host.carousel().select(2);
    await fixture.whenStable();
    expect(host.activeSlide()).toBe(2);

    host.carousel().next();
    await fixture.whenStable();
    expect(host.activeSlide()).toBe(2);

    host.carousel().prev();
    await fixture.whenStable();
    expect(host.activeSlide()).toBe(1);
  });

  it('updates activeSlide when navigating before Embla is ready', async () => {
    await fixture.whenStable();
    host.carousel().next();
    await fixture.whenStable();
    expect(host.activeSlide()).toBe(1);

    await emblaInitialized(fixture);
    expect(activeSlides()).toEqual([false, true, false]);
  });

  it('scrolls when activeSlide is bound to a new value', async () => {
    await emblaInitialized(fixture);

    host.activeSlide.set(2);
    await fixture.whenStable();
    expect(activeSlides()).toEqual([false, false, true]);
    expect(emblaApi()?.selectedScrollSnap()).toBe(2);
  });

  it('updates activeSlide from the arrows and the indicators', async () => {
    await emblaInitialized(fixture);

    (element.querySelector('.df-carousel-next') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(host.activeSlide()).toBe(1);

    indicatorButtons()[2].click();
    await fixture.whenStable();
    expect(host.activeSlide()).toBe(2);
  });

  it('goes from the first slide to the last slide with loop', async () => {
    host.loop.set(true);
    await emblaInitialized(fixture);

    host.carousel().prev();
    await fixture.whenStable();
    expect(host.activeSlide()).toBe(2);
  });

  it('turns off swipe with disableSwipe', async () => {
    await emblaInitialized(fixture);
    expect(emblaApi()?.internalEngine().options.watchDrag).toBe(true);

    host.disableSwipe.set(true);
    await fixture.whenStable();
    expect(emblaApi()?.internalEngine().options.watchDrag).toBe(false);
  });

  it('stops and starts the autoplay with pause() and play()', async () => {
    host.autoplayInterval.set(5000);
    await emblaInitialized(fixture);
    const liveRegion = () => element.querySelector('.df-carousel-container')?.getAttribute('aria-live');
    expect(liveRegion()).toBe('off');

    host.carousel().pause();
    await fixture.whenStable();
    expect(liveRegion()).toBe('polite');

    host.carousel().play();
    await fixture.whenStable();
    expect(liveRegion()).toBe('off');
  });

  it('shows the play/pause button between the arrows only with autoplay', async () => {
    await emblaInitialized(fixture);
    expect(element.querySelector('.df-carousel-rotation')).toBeNull();

    host.autoplayInterval.set(5000);
    host.loop.set(true);
    await fixture.whenStable();
    const controls = element.querySelector('.df-carousel-controls')!;
    expect(Array.from(controls.children).map((button) => button.className.match(/df-carousel-\w+/)?.[0])).toEqual([
      'df-carousel-prev',
      'df-carousel-rotation',
      'df-carousel-next'
    ]);

    host.slides.set([0]);
    await fixture.whenStable();
    expect(element.querySelector('.df-carousel-rotation')).toBeNull();
  });

  it('keeps each control in its own column when an arrow is removed', async () => {
    host.autoplayInterval.set(5000);
    await emblaInitialized(fixture);
    const column = (selector: string) => getComputedStyle(element.querySelector(selector)!).gridColumnStart;
    expect([column('.df-carousel-rotation'), column('.df-carousel-next')]).toEqual(['2', '3']);

    host.activeSlide.set(2);
    await fixture.whenStable();
    expect([column('.df-carousel-prev'), column('.df-carousel-rotation')]).toEqual(['1', '2']);
  });

  it('stops and starts the autoplay with the play/pause button', async () => {
    host.autoplayInterval.set(5000);
    await emblaInitialized(fixture);
    const button = element.querySelector<HTMLButtonElement>('.df-carousel-rotation')!;
    const icon = () => button.querySelector('svg')?.getAttribute('data-icon');
    expect(button.getAttribute('aria-label')).toBe('Stop automatic slide show');
    expect(icon()).toBe('pause');

    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-label')).toBe('Start automatic slide show');
    expect(icon()).toBe('play');

    host.carousel().play();
    await fixture.whenStable();
    expect(button.getAttribute('aria-label')).toBe('Stop automatic slide show');
    expect(icon()).toBe('pause');
  });

  it('shows the caption of the active slide on a band of the carousel', async () => {
    host.captions.set(true);
    await emblaInitialized(fixture);

    const lines = (container: Element | null | undefined) =>
      Array.from(container?.children ?? []).map((line) => line.textContent?.trim());
    const band = () => element.querySelector('.df-carousel-band > .df-carousel-caption');
    expect(band()?.getAttribute('aria-hidden')).toBe('true');
    expect(lines(band())).toEqual(['Title 0', 'Description 0']);
    expect(lines(slideElements()[0].querySelector('.df-carousel-slide-caption'))).toEqual(['Title 0', 'Description 0']);

    host.carousel().next();
    await fixture.whenStable();
    expect(lines(band())).toEqual(['Title 1', 'Description 1']);

    // The caption stays on a slide without text, so the band keeps the same height
    host.carousel().next();
    await fixture.whenStable();
    expect(band()).not.toBeNull();
    expect(lines(band())).toEqual([]);
  });

  it('keeps the indicators in the band, below the caption', async () => {
    host.captions.set(true);
    await emblaInitialized(fixture);
    const children = Array.from(element.querySelector('.df-carousel-band')!.children).map((child) => child.className);
    expect(children).toEqual(['df-carousel-caption', 'df-carousel-indicators']);
  });

  it('does not show a caption when no slide has one', async () => {
    await fixture.whenStable();
    expect(element.querySelector('.df-carousel-caption')).toBeNull();
    expect(element.querySelector('.df-carousel-slide-caption')).toBeNull();
  });

  describe('configuration', () => {
    it('should identify injectDfCarouselConfig when called outside an injection context', () => {
      expect(() => injectDfCarouselConfig()).toThrow(
        /NG0203: injectDfCarouselConfig\(\) can only be used within an injection context/
      );
    });

    it('should identify injectDfCarouselConfig when called within a reactive context', () => {
      const config = computed(() => injectDfCarouselConfig());
      expect(() => config()).toThrow(
        /NG0602: injectDfCarouselConfig\(\) cannot be called from within a reactive context/
      );
    });

    it('applies provideDfCarouselConfig values', async () => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        providers: [
          provideDfCarouselConfig({
            animation: false,
            ariaPrevLabel: 'Diapositive précédente',
            ariaPauseLabel: 'Arrêter le diaporama',
            ariaIndicatorLabel: (index) => `Diapositive ${index + 1}`,
            ariaSlideLabel: (index, count) => `${index + 1} sur ${count}`
          })
        ]
      });
      const configured = TestBed.createComponent(CarouselHost);
      configured.componentInstance.animation.set(undefined);
      configured.componentInstance.loop.set(true);
      configured.componentInstance.autoplayInterval.set(5000);
      await emblaInitialized(configured);

      const configuredElement: HTMLElement = configured.nativeElement;
      expect(configuredElement.querySelector('.df-carousel-prev')?.getAttribute('aria-label')).toBe(
        'Diapositive précédente'
      );
      expect(configuredElement.querySelector('.df-carousel-rotation')?.getAttribute('aria-label')).toBe(
        'Arrêter le diaporama'
      );
      expect(configuredElement.querySelector('.df-carousel-indicator')?.getAttribute('aria-label')).toBe(
        'Diapositive 1'
      );
      expect(configuredElement.querySelector('df-carousel-slide')?.getAttribute('aria-label')).toBe('1 sur 3');
      expect(configured.componentInstance.carousel()['state'].animation()).toBe(false);
    });
  });
});
