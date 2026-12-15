import { Component, signal } from '@angular/core';
import { DfToggle } from '@design-factory/angular/toggle';
import { DfAppContainer, DfTopNav, DfTopNavBrand, DfTopNavBrandLinkContent } from '@design-factory/angular/topnav';

@Component({
  selector: 'df-demo-topnav-basic',
  template: `
    <df-app-container>
      <df-topnav>
        <df-topnav-brand
          product="Design Factory"
          [module]="showModule() ? 'My Module' : undefined"
          [amaudeusLogoVector]="showVectorLogo()"
          href="."
        >
          @if (showCustomLink()) {
            <ng-template dfTopNavBrandLinkContent>
              <div
                aria-hidden="true"
                class="outpayced-logo"
                [style.mask-image]="'url(assets/img/components/topnav/demos/brand/outpayced-logo.svg)'"
              ></div>
              <span>Checkout</span>
            </ng-template>
          }
        </df-topnav-brand>
      </df-topnav>
      <main class="p-4 p-md-7">
        <h3>Options</h3>
        <div class="d-flex flex-column gap-2">
          <df-toggle size="sm" [(checked)]="showModule" aria-label="Module visibility">Show module</df-toggle>
          <df-toggle size="sm" [(checked)]="showCustomLink" aria-label="Custom look"> Show custom look </df-toggle>
          <df-toggle
            size="sm"
            [(checked)]="showVectorLogo"
            [disabled]="showCustomLink()"
            aria-label="Vector logo visibility"
          >
            Show vector logo
          </df-toggle>
        </div>
      </main>
    </df-app-container>
  `,
  styles: `
    .outpayced-logo {
      width: 97px;
      height: 30px;
      background-color: currentColor;
    }
  `,
  imports: [DfAppContainer, DfTopNav, DfTopNavBrand, DfTopNavBrandLinkContent, DfToggle]
})
export class DfDemoTopNavBrand {
  readonly showModule = signal(false);
  readonly showCustomLink = signal(false);
  readonly showVectorLogo = signal(false);
}
