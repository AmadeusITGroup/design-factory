import { Component } from '@angular/core';
import { NgbCarousel, NgbSlide } from '@ng-bootstrap/ng-bootstrap/carousel';

@Component({
  imports: [NgbCarousel, NgbSlide],
  template: `
    <div id="carousel-example" class="p-3" style="max-width: 600px">
      <ngb-carousel [interval]="0" [showNavigationArrows]="false" [showNavigationIndicators]="false">
        @for (color of colors; track color) {
          <ng-template ngbSlide>
            <div class="w-100" style="height: 300px" [style.background-color]="color"></div>
            <div class="carousel-caption">
              <h3 class="mb-0 mb-md-3">No mouse navigation</h3>
              <p class="d-none d-sm-block">This carousel hides navigation arrows and indicators.</p>
            </div>
          </ng-template>
        }
      </ngb-carousel>
    </div>
  `
})
export class LegacyCarouselNoControls {
  readonly colors = ['#2f4858', '#33658a', '#55436b'];
}
