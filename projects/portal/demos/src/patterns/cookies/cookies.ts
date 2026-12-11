import { afterNextRender, Component, inject } from '@angular/core';
import { CookiesFooterPatternComponent } from './shared-cookies/footer.component';
import { CookieService } from './shared-cookies/cookies.service';
import { NgOptimizedImage } from '@angular/common';
import { DfTopNav, DfTopNavBrand } from '@design-factory/angular/topnav';

@Component({
  selector: 'df-demo-pattern-cookies',
  imports: [DfTopNav, DfTopNavBrand, CookiesFooterPatternComponent, NgOptimizedImage],
  template: `
    <div class="vh-100 d-flex flex-column">
      <df-topnav>
        <df-topnav-brand product="Design Factory" />
      </df-topnav>
      <div class="position-relative h-100 overflow-hidden">
        <img
          ngSrc="assets/img/patterns/cookies/examples/background_amadeus.webp"
          fill
          alt="Responsive image"
          class="object-fit-cover"
        />
      </div>
      <df-demo-cookies-footer />
    </div>
  `
})
export class DfdPatternCookies {
  constructor() {
    const cookieService = inject(CookieService);
    afterNextRender(() => cookieService.openModal('default'));
  }
}
