import { Component, signal } from '@angular/core';
import { NgbCarousel, NgbSlide, NgbSlideEvent } from '@ng-bootstrap/ng-bootstrap/carousel';

@Component({
  imports: [NgbCarousel, NgbSlide],
  template: `
    <div id="carousel-example" class="p-3" style="max-width: 600px">
      <ngb-carousel
        [interval]="0"
        [wrap]="false"
        [class.df-carousel-isFirst]="activeId() === slides[0].id"
        [class.df-carousel-isLast]="activeId() === slides[slides.length - 1].id"
        (slid)="activeId.set($event.current)"
      >
        @for (slide of slides; track slide.id) {
          <ng-template ngbSlide [id]="slide.id">
            <div class="w-100" style="height: 300px" [style.background-color]="slide.color"></div>
            <div class="carousel-caption">
              <h3 class="mb-0 mb-md-3">{{ slide.title }}</h3>
              <p class="d-none d-sm-block">This carousel does not wrap after the last slide.</p>
            </div>
          </ng-template>
        }
      </ngb-carousel>
    </div>
  `
})
export class LegacyCarouselNoWrap {
  readonly slides = [
    { id: 'first', title: 'First slide', color: '#2f4858' },
    { id: 'middle', title: 'Middle slide', color: '#33658a' },
    { id: 'last', title: 'Last slide', color: '#55436b' }
  ];
  readonly activeId = signal<NgbSlideEvent['current']>('first');
}
