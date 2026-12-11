import { Component } from '@angular/core';
import { DfIconButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-demo-links-icon-only',
  template: `
    This is an icon-only link
    <a
      dfIconButton
      appearance="text"
      variant="neutral"
      href="https://www.google.com/"
      aria-label="Google"
      target="_blank"
      class="fa-brands fa-google"
    ></a>
  `,
  imports: [DfIconButton]
})
export class DfDemoLinksIconOnly {}
