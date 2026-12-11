import { Component, inject, Service, linkedSignal, signal } from '@angular/core';
import { DfAlert, DfAlertTitle, DfAlertDetails } from '@design-factory/angular/alert';
import { DemoVersionService } from '../../services/version.service';

@Service()
export class DeprecationAlertService {
  readonly showPreviewAlert = signal(true);
  readonly showDeprecatedAlert = linkedSignal(inject(DemoVersionService).isCurrentVersionDeprecated);
}

@Component({
  selector: 'df-demo-deprecation-alert',
  template: `
    <!-- TODO: Remove the preview banner when v23 is released. -->
    @if (deprecationAlertService.showPreviewAlert()) {
      <df-alert
        appearance="banner"
        type="warning"
        dismissible
        (closed)="deprecationAlertService.showPreviewAlert.set(false)"
      >
        <df-alert-title> Public preview </df-alert-title>
        <df-alert-details>
          This is a preview of Design Factory v23, which is expected by the end of January 2027. Note that many
          documentation links may not work until v23 is released.
        </df-alert-details>
      </df-alert>
    }
    @if (deprecationAlertService.showDeprecatedAlert()) {
      <df-alert
        appearance="banner"
        type="warning"
        dismissible
        (closed)="deprecationAlertService.showDeprecatedAlert.set(false)"
      >
        Please note that this version of Design Factory is deprecated, as described in our
        <a
          href="https://amadeusworkplace.sharepoint.com/sites/AmadeusDesignFactory/SitePages/Design-Factory---Release-management.aspx?&OR=Teams-HL&CT=1738054335895&clickparams=eyJBcHBOYW1lIjoiVGVhbXMtRGVza3RvcCIsIkFwcFZlcnNpb24iOiI0OS8yNDEyMDEwMDIyMSIsIkhhc0ZlZGVyYXRlZFVzZXIiOmZhbHNlfQ%3D%3D"
          target="_blank"
          >Support policy</a
        >.
      </df-alert>
    }
  `,
  imports: [DfAlert, DfAlertTitle, DfAlertDetails]
})
export class DeprecationAlertComponent {
  readonly deprecationAlertService = inject(DeprecationAlertService);
}
