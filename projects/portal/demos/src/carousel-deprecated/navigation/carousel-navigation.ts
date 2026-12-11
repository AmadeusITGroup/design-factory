import { DfButtonGroup } from '@design-factory/angular/buttongroup';
import { Component, inject, signal } from '@angular/core';
import { NgbCarouselConfig, NgbCarousel, NgbSlide } from '@ng-bootstrap/ng-bootstrap/carousel';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-carousel-deprecated-navigation',
  templateUrl: './carousel-navigation.html',
  providers: [NgbCarouselConfig],
  imports: [NgbCarousel, NgbSlide, DfButton, DfButtonGroup, DfSeparator]
})
export class DfdCarouselDeprecatedNavigation {
  readonly showNavigationArrows = signal(false);
  readonly showNavigationIndicators = signal(false);
  readonly images = [1, 2, 3].map((it) => `assets/img/components/carousel-${it}.webp`);

  constructor() {
    // customize default values of carousels used by this component tree
    const config = inject(NgbCarouselConfig);
    config.showNavigationArrows = true;
    config.showNavigationIndicators = true;
  }

  toggleNavigationArrows() {
    this.showNavigationArrows.update((v) => !v);
  }
  toggleNavigationIndicators() {
    this.showNavigationIndicators.update((v) => !v);
  }
}
