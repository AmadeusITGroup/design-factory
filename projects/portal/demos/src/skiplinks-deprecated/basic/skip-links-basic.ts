import { Component, ElementRef, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SkipLinkDirective, SkipLinksContainerComponent } from '@design-factory/design-factory/accessibility';

@Component({
  selector: 'df-demo-skiplinks-deprecated-basic',
  imports: [RouterLink, SkipLinkDirective, SkipLinksContainerComponent],
  styles: `
    article {
      margin: 1rem 0 0 250px;
      min-height: 200px;
    }
  `,
  template: `
    <df-skip-links-container>
      <a dfSkipLink [class.active]="true" routerLink="." fragment="content">Skip to Main Content</a>
    </df-skip-links-container>

    <article>
      The first element here is focused programmatically just for demonstration. You should put your component right
      after the opening body tag, so it will be the first focusable element.
    </article>

    <h2 id="content">Main Content</h2>

    @for (n of [1, 2, 3, 4, 5]; track n) {
      <p>
        Raw denim you probably haven't heard of them jean shorts Austin. Nesciunt tofu stumptown aliqua, retro synth
        master cleanse. Mustache cliche tempor, williamsburg carles vegan helvetica. Reprehenderit butcher retro
        keffiyeh dreamcatcher synth. Cosby sweater eu banh mi, qui irure terry richardson ex squid. Aliquip placeat
        salvia cillum iphone. Seitan aliquip quis cardigan american apparel, butcher voluptate nisi qui.
      </p>
    }
  `
})
export class DfdSkipLinksDeprecatedBasic {
  readonly skipLink = viewChild(SkipLinkDirective, { read: ElementRef });
  constructor() {
    setTimeout(() => {
      this.skipLink()?.nativeElement?.focus();
    });
  }
}
