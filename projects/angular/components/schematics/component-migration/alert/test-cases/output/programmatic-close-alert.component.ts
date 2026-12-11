import { DfAlert } from '@design-factory/angular/alert';
import { Component, ViewChild } from '@angular/core';

@Component({
  selector: 'app-programmatic-close-alert',
  template: `<!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert dismissible #alert class="mb-5">Programmatic alert</df-alert>`,
  imports: [DfAlert]
})
export class ProgrammaticCloseAlertComponent {
  @ViewChild('alert') alert!: DfAlert;
  closed = false;

  closeAlert() {
    // TODO(df-migration alert.programmatic-close): close() now returns a Promise. Migrate this legacy Observable close handling manually.
    this.alert.close().subscribe(() => {
      this.closed = true;
    });
  }
}
