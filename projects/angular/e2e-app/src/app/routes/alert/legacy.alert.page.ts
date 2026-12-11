import { Component } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

@Component({
  selector: 'app-alert-legacy-page',
  imports: [
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    DfInsertIconDirective,
    NgbAlert
  ],
  styles: `
    /* Keep body tall enough for screenshot tests: .df-page-alert is fixed and out of normal flow. */
    .df-page-alert-placeholder {
      min-height: 4.625rem;
    }
  `,
  template: `
    <nav class="navbar navbar-expand bg-dark-primary" aria-label="Main">
      <a class="navbar-brand" href="/">Design Factory</a>
      <div class="navbar-nav"><a class="nav-link" href="/">Home</a></div>
    </nav>
    <main class="df-page-alert-placeholder">
      <ngb-alert dfInsertAlertIcon class="df-page-alert" type="success">
        Well done! You successfully read this important alert message.
      </ngb-alert>
    </main>
  `
})
export class LegacyAlertPage {}
