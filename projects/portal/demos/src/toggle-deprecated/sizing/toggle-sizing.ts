import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-toggle-deprecated-sizing',
  templateUrl: './toggle-sizing.html',
  imports: [FormField]
})
export class NgbdToggleSizes {
  readonly sizingToggle1 = signal(true);
  readonly sizingToggle1Form = form(this.sizingToggle1);

  readonly sizingToggle2 = signal(true);
  readonly sizingToggle2Form = form(this.sizingToggle2);

  readonly sizingToggle3 = signal(true);
  readonly sizingToggle3Form = form(this.sizingToggle3);
}
