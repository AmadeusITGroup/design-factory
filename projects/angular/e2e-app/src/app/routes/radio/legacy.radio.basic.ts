import { booleanAttribute, Component, input, linkedSignal } from '@angular/core';
import { disabled, form, FormField, provideSignalFormsConfig, required } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  providers: [
    provideSignalFormsConfig({ classes: { 'is-invalid': ({ state }) => state().invalid() && state().touched() } })
  ],
  styles: `
    .demo-container {
      padding: 0.75rem;
      background-color: chartreuse;
    }

    :host-context([data-df-theme='dark']) .demo-container {
      background-color: #3f5f00;
    }
  `,
  template: `
    <div class="demo-container">
      @for (size of sizes; track size) {
        @let form = forms[$index];
        <form novalidate [class.form-sm]="size === 'sm'" [class.form-lg]="size === 'lg'" class="mb-3">
          <fieldset
            role="radiogroup"
            [attr.aria-required]="required() ? 'true' : null"
            aria-labelledby="radio-{{ size }}-mandatory-1"
            [class.is-invalid]="form().invalid() && form().touched()"
            [attr.aria-describedby]="
              form().invalid() && form().touched() ? 'radio-' + size + '-mandatory-errormessage' : undefined
            "
          >
            <legend id="radio-{{ size }}-mandatory-1">
              Select your option:
              @if (required()) {
                <span class="mandatory-indicator" aria-hidden="true">*</span>
              }
            </legend>
            <div class="form-check">
              <input
                class="form-check-input"
                type="radio"
                id="exampleRadios-{{ size }}-Mandatory1"
                value="option1"
                [formField]="form"
              />
              <label class="form-check-label" for="exampleRadios-{{ size }}-Mandatory1">Option 1</label>
            </div>

            <div class="form-check">
              <input
                class="form-check-input"
                type="radio"
                id="exampleRadios-{{ size }}-Mandatory2"
                value="option2"
                [formField]="form"
              />
              <label class="form-check-label" for="exampleRadios-{{ size }}-Mandatory2">Option 2</label>
            </div>
          </fieldset>
          @if (form().invalid() && form().touched()) {
            <div class="invalid-feedback small" id="radio-{{ size }}-mandatory-errormessage">
              {{ form().errors()[0].message }}
            </div>
          }
        </form>
      }
    </div>
  `
})
export class LegacyRadioBasic {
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
