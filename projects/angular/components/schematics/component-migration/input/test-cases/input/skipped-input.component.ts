import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-skipped-input',
  imports: [NgClass, FormsModule, ReactiveFormsModule],
  template: `
    <label class="form-label" for="amount">Amount</label>
    <input type="number" class="form-control" id="amount" [(ngModel)]="amount" min="0" />
    <textarea class="form-control" [(ngModel)]="description" rows="4"></textarea>

    <label class="form-label" for="native-search">Search</label>
    <input #nativeInput class="form-control" id="native-search" (keyup.enter)="nativeInput.blur()" />
    <input class="form-control" appNumberValidator [(ngModel)]="formattedAmount" />
    <input class="form-control" [type]="inputType" [(ngModel)]="description" />
    <input class="form-control" [ngClass]="{ 'form-control-sm': compact }" />
    <input [class.form-control]="true" />
    <input [ngClass]="inputClasses" />
    <input class="form-control" [attr.id]="dynamicId" [attr.aria-describedby]="descriptionId" />
    <input class="form-control" [attr.aria-invalid]="invalid" />
    <input class="form-control" aria-invalid="true" />
    <input class="form-control" disabled="false" />
    <input class="form-control form-control-sm form-control-lg" />
    <input class="form-control" [formControl]="control" [(ngModel)]="description" />

    <div class="input-group">
      <span class="input-group-text fa-search"></span>
      <input class="form-control df-input-withicon" [(ngModel)]="query" />
      <div class="input-group-append" (click)="query = ''" [class.df-is-empty]="!query">
        <button class="input-group-text fa-times"><span class="visually-hidden">Clear text</span></button>
      </div>
    </div>
    <div [ngClass]="{ 'form-floating': floating }">
      <input class="form-control" placeholder="Floating field" />
    </div>

    <span class="fw-medium">External validation<span class="mandatory-indicator">*</span></span>
    <input class="form-control" [ngClass]="{ 'is-invalid': invalid }" [readOnly]="readonly" />
    <div [class.is-invalid]="invalid">
      <input class="form-control" />
      <div class="invalid-feedback">Server error</div>
    </div>

    <input class="form-control" type="file" id="file" />
    <label class="form-label" for="file">File</label>
    <input class="form-check-input" type="checkbox" id="checkbox" />
    <label class="form-check-label" for="checkbox">Checkbox</label>
    <input class="form-control" type="radio" id="radio" />
    <label class="form-label" for="radio">Radio</label>
    <label class="form-control border-0">Display only</label>
    <label class="form-label" for="selection">Selection</label>
    <select id="selection" class="form-control"><option>Option</option></select>
  `
})
export class SkippedInputComponent {
  amount = 0;
  description = '';
  formattedAmount = '';
  inputType = 'text';
  compact = false;
  dynamicId = 'dynamic';
  descriptionId = 'description';
  invalid = false;
  query = '';
  floating = false;
  readonly = false;
  inputClasses = 'form-control form-control-sm';
  control = new FormControl('', { nonNullable: true });
}
