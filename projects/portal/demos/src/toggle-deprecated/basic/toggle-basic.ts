import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-toggle-deprecated-basic',
  templateUrl: './toggle-basic.html',
  imports: [FormField]
})
export class NgbdToggleBasic {
  readonly basicToggle1 = signal(true);
  readonly basicToggle1Form = form(this.basicToggle1);

  readonly basicToggle2 = signal(true);
  readonly basicToggle2Form = form(this.basicToggle2);

  readonly basicToggle3 = signal(true);
  readonly basicToggle3Form = form(this.basicToggle3);

  readonly basicToggle4 = signal(true);
  readonly basicToggle4Form = form(this.basicToggle4);
}
