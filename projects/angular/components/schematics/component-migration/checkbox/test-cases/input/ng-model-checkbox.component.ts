import { Component } from '@angular/core';

@Component({
  imports: [],
  template: `
    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="terms" [(ngModel)]="acceptedTerms" />
      <label class="form-check-label" for="terms">Accept terms</label>
    </div>

    <div class="form-check">
      <input class="form-check-input" type="checkbox" id="newsletter" [ngModel]="newsletterOptIn" />
      <label class="form-check-label" for="newsletter">Newsletter</label>
    </div>
  `
})
export class NgModelCheckboxComponent {
  acceptedTerms = false;
  readonly newsletterOptIn = false;
}
