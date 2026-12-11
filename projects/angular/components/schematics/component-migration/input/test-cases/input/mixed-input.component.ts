import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DfInput } from '@design-factory/angular/input';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';

@Component({
  selector: 'app-mixed-input',
  imports: [FormsModule, DfInput, DfLabel, DfFormField],
  template: `
    <df-form-field>
      <df-label>Already migrated</df-label>
      <input dfInput [(ngModel)]="text" />
    </df-form-field>
    <df-form-field>
      <label class="form-label" [attr.for]="partialId">Partial migration</label>
      <input class="form-control" [id]="partialId" [(ngModel)]="text" />
    </df-form-field>
    <label class="form-label" for="existing-input">Existing input</label>
    <input dfInput id="existing-input" />
  `
})
export class MixedInputComponent {
  partialId = 'partial';
  text = '';
}
