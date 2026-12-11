import { Component, inject, signal } from '@angular/core';
import { NgbCarouselConfig, NgbCarousel, NgbSlide } from '@ng-bootstrap/ng-bootstrap/carousel';

@Component({
  selector: 'df-demo-carousel-deprecated-config',
  templateUrl: './carousel-config.html',
  providers: [NgbCarouselConfig],
  imports: [NgbCarousel, NgbSlide]
})
export class DfdCarouselDeprecatedConfig {
  readonly isFirst = signal(true);
  readonly isLast = signal(false);

  constructor() {
    // customize default values of carousels used by this component tree
    const config = inject(NgbCarouselConfig);
    config.interval = 10000;
    config.wrap = false;
  }

  setIsFirst() {
    this.isFirst.set(true);
  }

  setIsMiddle() {
    this.isFirst.set(false);
    this.isLast.set(false);
  }

  setIsLast() {
    this.isLast.set(true);
  }
}
