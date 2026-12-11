import { Component } from '@angular/core';
import { NgbCarousel, NgbSlide } from '@ng-bootstrap/ng-bootstrap/carousel';

@Component({
  imports: [NgbCarousel, NgbSlide],
  template: `
    <div id="carousel-example" class="p-3" style="max-width: 600px">
      <ngb-carousel [interval]="0">
        @for (slide of slides; track slide.title) {
          <ng-template ngbSlide>
            <div class="w-100" style="height: 300px" [style.background-color]="slide.color"></div>
            <div class="carousel-caption">
              <h3 class="mb-0 mb-md-3">{{ slide.title }}</h3>
              @if (slide.text) {
                <p class="d-none d-sm-block">{{ slide.text }}</p>
              }
            </div>
          </ng-template>
        }
      </ngb-carousel>
    </div>
  `
})
export class LegacyCarouselBasic {
  readonly slides = [
    {
      title: 'First slide label',
      text: 'Nulla vitae elit libero, a pharetra augue mollis interdum.',
      color: '#2f4858'
    },
    { title: 'Second slide label', text: '', color: '#33658a' },
    {
      title: 'Third slide label',
      text: 'Praesent commodo cursus magna, vel scelerisque nisl consectetur.',
      color: '#55436b'
    }
  ];
}
