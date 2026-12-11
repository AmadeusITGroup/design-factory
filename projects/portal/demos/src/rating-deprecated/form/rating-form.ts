import { Component, signal } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { DfButton } from '@design-factory/angular/button';
import { DfSeparator } from '@design-factory/angular/separator';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';
import { DecimalPipe } from '@angular/common';
import { compatForm } from '@angular/forms/signals/compat';
import { FieldTree } from '@angular/forms/signals';

@Component({
  selector: 'df-demo-rating-deprecated-form',
  templateUrl: './rating-form.html',
  styles: [
    `
      .h3 {
        margin-bottom: 0px;
      }
      ngb-rating {
        margin-bottom: 0px;
      }
      .rating-label {
        min-width: 1.875rem;
      }
    `
  ],
  imports: [NgbRating, DecimalPipe, ReactiveFormsModule, DfButton, DfSeparator]
})
export class NgbdRatingForm {
  readonly ctrl = new FormControl<number | null>(null, { validators: Validators.required });
  private readonly model = signal(this.ctrl);
  readonly form: FieldTree<FormControl<number | null>> = compatForm(this.model);

  constructor() {
    this.form().markAsTouched();
  }

  clear() {
    this.ctrl.setValue(null);
  }

  ariaText(current: number, max: number): string {
    return `Rating: ${current} out of ${max} stars`;
  }
}
