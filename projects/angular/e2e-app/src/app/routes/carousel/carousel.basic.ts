import { Component, computed, input } from '@angular/core';
import { DfCarousel, DfCarouselSlide } from '@design-factory/angular/carousel';

// Wrapped version of legacy.carousel.basic.ts. ngb-carousel wraps by default, hence loop, turned off with ?loop=false.
@Component({
  imports: [DfCarousel, DfCarouselSlide],
  template: `
    <div id="carousel-example" style="max-width: 600px; padding: 1rem">
      <df-carousel aria-label="Basic carousel" [loop]="loop()">
        @for (slide of slides; track slide.title) {
          <df-carousel-slide
            [captionTitle]="showTitle() ? slide.title : undefined"
            [captionDescription]="showDescription() ? slide.text : undefined"
          >
            <div style="height: 300px" [style.background-color]="slide.color"></div>
          </df-carousel-slide>
        }
      </df-carousel>
    </div>
  `
})
export class CarouselBasic {
  readonly loop = input(true, { transform: (value: string | undefined) => value !== 'false' });
  // ?caption=title shows the title; ?caption=full shows the title and description.
  readonly caption = input<string>();
  readonly showTitle = computed(() => this.caption() === 'title' || this.caption() === 'full');
  readonly showDescription = computed(() => this.caption() === 'full');
  readonly slides = [
    {
      title: 'First slide label',
      text: 'Nulla vitae elit libero, a pharetra augue mollis interdum.',
      color: '#2f4858'
    },
    {
      title: 'Second slide label',
      text: 'Maecenas faucibus mollis interdum, donec ullamcorper nulla non metus auctor fringilla.',
      color: '#33658a'
    },
    {
      title: 'Third slide label',
      text: 'Praesent commodo cursus magna, vel scelerisque nisl consectetur.',
      color: '#55436b'
    }
  ];
}
