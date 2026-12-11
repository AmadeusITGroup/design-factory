import { Component, input } from '@angular/core';
import { DfAppContainer, DfTopNav, DfTopNavBrand } from '@design-factory/angular/topnav';

@Component({
  template: `
    <df-app-container>
      <df-topnav>
        <df-topnav-brand
          product="Product name"
          [module]="showModule() ? 'Module' : undefined"
          [amaudeusLogoVector]="showVectorLogo()"
        />
      </df-topnav>
      <main class="main-content">Content</main>
    </df-app-container>
  `,
  imports: [DfAppContainer, DfTopNav, DfTopNavBrand],
  styles: `
    .main-content {
      padding: var(--df-spacing-4);
      @media (min-width: 768px) {
        padding: var(--df-spacing-7);
      }
    }
  `
})
export class TopNavBrand {
  readonly showModule = input(false);
  readonly showVectorLogo = input(false);
}
