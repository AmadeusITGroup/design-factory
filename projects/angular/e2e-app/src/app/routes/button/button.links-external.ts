import { Component } from '@angular/core';
import { DfButton, DfIconButton } from '@design-factory/angular/button';

@Component({
  selector: 'app-button-link-external',
  imports: [DfButton, DfIconButton],
  styles: `
    .container {
      display: flex;
      gap: 1rem;
      padding: 1rem;
    }
  `,
  template: `
    <div class="container">
      <a dfButton href="https://www.google.com/" target="_blank">Google</a>
      <a
        dfIconButton
        appearance="text"
        variant="neutral"
        href="https://www.google.com/"
        aria-label="Google"
        target="_blank"
        class="fa-brands fa-google"
      ></a>
    </div>
  `
})
export class ButtonLinkExternal {}
