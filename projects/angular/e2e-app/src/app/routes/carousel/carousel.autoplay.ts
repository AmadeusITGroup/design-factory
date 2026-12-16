import { Component, input } from '@angular/core';
import { DfCarousel, DfCarouselSlide } from '@design-factory/angular/carousel';

// The legacy routes use [interval]="0", autoplay is covered by the wrapped carousel only
@Component({
  imports: [DfCarousel, DfCarouselSlide],
  template: `
    <div id="carousel-example" style="max-width: 600px; padding: 1rem">
      <df-carousel aria-label="Carousel with autoplay" [autoplayInterval]="delay()">
        @for (slide of slides; track slide.title) {
          <df-carousel-slide [captionTitle]="slide.title">
            <div style="height: 300px" [style.background-color]="slide.color"></div>
          </df-carousel-slide>
        }
      </df-carousel>
    </div>
  `
})
export class CarouselAutoplay {
  // A long default delay keeps screenshots stable, tests use a short delay with ?delay=
  readonly delay = input(60000, { transform: (value: string | undefined) => Number(value ?? 60000) });
  readonly slides = [
    { title: 'First slide', color: '#2f4858' },
    { title: 'Second slide', color: '#33658a' },
    { title: 'Third slide', color: '#55436b' }
  ];
}
