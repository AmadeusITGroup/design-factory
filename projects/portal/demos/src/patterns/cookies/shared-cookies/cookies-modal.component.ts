import { Component, inject } from '@angular/core';
import { CookieService } from './cookies.service';
import CookiesDefaultComponent from '../default-cookies/default-cookies.component';
import CookiesPreferencesComponent from '../preferences-cookies/preferences-cookies.component';
import { DfButton, DfIconButton } from '@design-factory/angular/button';
import {
  DfModalActions,
  DfModalBody,
  DfModalClose,
  DfModalHeader,
  DfModalSecondaryActions
} from '@design-factory/angular/modal';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  selector: 'df-demo-cookies-modal-example',
  imports: [
    CookiesDefaultComponent,
    CookiesPreferencesComponent,
    DfIconButton,
    DfModalBody,
    DfModalHeader,
    DfButton,
    DfModalActions,
    DfModalClose,
    DfIcon,
    DfModalSecondaryActions
  ],
  template: `
    @switch (cookies.page()) {
      @case ('default') {
        <df-modal-header>
          <df-icon class="fa-solid fa-cookie-bite" />
          We use cookies
        </df-modal-header>

        <df-modal-body>
          <df-demo-cookies-default-example />
        </df-modal-body>

        <df-modal-actions>
          <df-modal-secondary-actions>
            <button dfButton appearance="text" (click)="cookies.page.set('preferences')">Cookie preferences</button>
          </df-modal-secondary-actions>
          <button dfButton dfModalClose="dismiss-all">Reject all</button>
          <button dfButton dfModalClose="accept-all" autofocus>Accept all</button>
        </df-modal-actions>
      }
      @case ('preferences') {
        <df-modal-header>
          <button
            dfIconButton
            appearance="text"
            class="fa-arrow-left"
            (click)="cookies.page.set('default')"
            aria-label="Back to cookies overview"
          ></button>
          Cookie preferences
        </df-modal-header>
        <df-modal-body>
          <df-demo-cookies-preferences-example [form]="cookies.preferences" />
        </df-modal-body>
        <df-modal-actions>
          <button dfButton dfModalClose="dismiss-all">Reject all</button>
          <button dfButton dfModalClose="accept-all" autofocus>Accept all</button>
          <button dfButton dfModalClose="save-preferences">Save preferences</button>
        </df-modal-actions>
      }
    }
  `
})
export class CookiesModalComponent {
  protected readonly cookies = inject(CookieService);
}
