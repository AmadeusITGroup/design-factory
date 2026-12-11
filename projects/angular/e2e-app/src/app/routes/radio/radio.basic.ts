import { booleanAttribute, Component, input, linkedSignal } from '@angular/core';
import { disabled, form, FormField, required } from '@angular/forms/signals';
import { DfError, DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';

@Component({
  imports: [DfRadio, DfRadioGroup, DfFormField, DfLabel, DfError, FormField],
  styles: `
    .demo-container {
      padding: 0.75rem;
      background-color: chartreuse;
    }

    :host-context([data-df-theme='dark']) .demo-container {
      background-color: #3f5f00;
    }

    df-form-field {
      margin-bottom: 1rem;
    }
  `,
  template: `
    <div class="demo-container">
      @for (size of sizes; track size) {
        @let form = forms[$index];
        <df-form-field [size]="size">
          <df-label>Select your option:</df-label>
          <df-radio-group [formField]="form">
            <df-radio value="option1">Option 1</df-radio>
            <df-radio value="option2">Option 2</df-radio>
          </df-radio-group>
          @for (error of form().touched() ? form().errors() : []; track error) {
            <df-error>{{ error.message }}</df-error>
          }
        </df-form-field>
      }
    </div>
  `
})
export class RadioBasic {
  readonly sizes = ['sm', 'md', 'lg'] as const;
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly initialValue = input('');
  readonly model = linkedSignal(() => this.initialValue());
  readonly forms = this.sizes.map(() =>
    form(this.model, (schemaPath) => {
      required(schemaPath, {
        message: 'Please select an option.',
        when: () => !this.disabled() && this.required()
      });
      disabled(schemaPath, { when: this.disabled });
    })
  );
}
