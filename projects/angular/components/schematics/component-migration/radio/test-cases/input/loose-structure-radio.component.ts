import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { NgbPopover } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-loose-structure-radio',
  template: `
    <div class="form-check">
      <input class="form-check-input" type="radio" id="first" value="first" [formField]="choice" />
      <label class="form-check-label" for="first">First</label>
    </div>
    <div class="form-check">
      <input class="form-check-input" type="radio" id="second" value="second" [formField]="choice" />
      <label class="form-check-label" for="second">Second</label>
      <span class="fa-info-circle" [ngbPopover]="popContent"></span>
    </div>
  `,
  imports: [FormField, NgbPopover]
})
export class LooseStructureRadioComponent {
  choice = form(signal('first'));
  popContent = 'Additional information about the second option.';
}
