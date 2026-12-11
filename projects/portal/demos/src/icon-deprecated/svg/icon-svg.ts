import { Component } from '@angular/core';
import { DfAmadeusLogoComponent } from '@design-factory/design-factory/amadeus-logo';

@Component({
  selector: 'df-demo-icon-deprecated-svg',
  template: `
    <div class="container">
      <div class="row no-gutters my-row-height">
        <div class="col d-flex flex-column align-content-center justify-content-center p-3">
          <df-amadeus-logo color="main" svgClass="w-100" />
        </div>
        <div class="col bg-neutral d-flex flex-column align-content-center justify-content-center p-3">
          <df-amadeus-logo color="alt" svgClass="w-100" />
        </div>
      </div>
    </div>
  `,
  imports: [DfAmadeusLogoComponent],
  styles: [
    `
      .my-row-height {
        height: 120px;
      }
    `
  ]
})
export class DfdIconDeprecatedSvg {}
