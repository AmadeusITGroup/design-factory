import { Component } from '@angular/core';

@Component({
  selector: 'app-legacy-button-link-external',
  styles: `
    .container {
      display: flex;
      gap: 1rem;
      padding: 1rem;
    }
  `,
  template: `
    <div class="container">
      <a class="btn btn-primary" href="https://www.google.com/" target="_blank">Google</a>
      <a
        class="df-link-icononly fa-brands fa-google"
        href="https://www.google.com/"
        aria-label="Google"
        target="_blank"
      ></a>
    </div>
  `
})
export class LegacyButtonLinkExternal {}
