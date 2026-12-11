import { booleanAttribute, Component, input, linkedSignal } from '@angular/core';
import { disabled, form, FormField, required, validate } from '@angular/forms/signals';
import { DfRadioButton, DfRadioButtonGroup } from '@design-factory/angular/buttongroup/radiobutton';

@Component({
  styleUrls: ['./buttongroup.demo.scss'],
  template: `
    <div class="demo-grid" [class.mirror]="mirror()">
      @for (size of sizes; track size) {
        @let form = forms[$index];
        <div class="demo-row">
          <form novalidate class="demo-cell">
            <df-radio-button-group
              aria-label="Basic radio group example"
              [formField]="form"
              [size]="size"
              [appearance]="appearance()"
              [orientation]="orientation()"
              [mirror]="mirror()"
              [spaced]="spaced()"
            >
              <df-radio-button value="one">one</df-radio-button>
              <df-radio-button value="two">two</df-radio-button>
              <df-radio-button value="three" [disabled]="true">three</df-radio-button>
              <df-radio-button value="four">four</df-radio-button>
            </df-radio-button-group>
          </form>
        </div>
      }
    </div>
    <button (click)="reset()">Reset</button>
  `,
  imports: [FormField, DfRadioButtonGroup, DfRadioButton]
})
export class ButtonGroupRadio {
  readonly sizes = ['sm', 'md', 'lg'] as const;
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal', {
    transform: (value) => (value === 'vertical' ? 'vertical' : 'horizontal')
  });
  readonly spaced = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly mirror = input(false, { transform: booleanAttribute });
  readonly appearance = input<'outline' | 'solid'>('outline', {
    transform: (value) => (value === 'solid' ? 'solid' : 'outline')
  });
  readonly initialValue = input('');
  readonly model = linkedSignal(() => this.initialValue());
  readonly forms = this.sizes.map(() =>
    form(this.model, (schemaPath) => {
      required(schemaPath, {
        message: 'Please select an option.',
        when: () => !this.disabled() && this.required()
      });
      validate(schemaPath, () => {
        return this.invalid() ? { kind: 'invalid', message: 'Invalid value' } : undefined;
      });
      disabled(schemaPath, { when: this.disabled });
    })
  );
  reset(): void {
    this.model.set('');
    this.forms.forEach((form) => form().reset());
  }
}
