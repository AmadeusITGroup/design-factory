import { booleanAttribute, Component, computed, input, linkedSignal } from '@angular/core';
import { disabled, form, FormField, required, validate } from '@angular/forms/signals';

@Component({
  styleUrls: ['./buttongroup.demo.scss'],
  template: `
    <div class="demo-grid" [class.mirror]="mirror()">
      @for (size of sizes; track size) {
        @let form = forms[$index].form;
        @let labelClasses = forms[$index].labelClasses;
        <div class="demo-row">
          <form novalidate class="demo-cell">
            <div
              aria-label="Basic radio group example"
              [class.btn-group-lg]="size === 'lg'"
              [class.btn-group-sm]="size === 'sm'"
              [class.btn-group]="orientation() !== 'vertical'"
              [class.btn-group-vertical]="orientation() === 'vertical'"
              [class.df-btn-group-spaced]="spaced()"
              role="radiogroup"
            >
              <input class="btn-check" [formField]="form" id="radio-{{ size }}-one" type="radio" value="one" />
              <label [class]="labelClasses()" for="radio-{{ size }}-one">one</label>
              <input class="btn-check" [formField]="form" id="radio-{{ size }}-two" type="radio" value="two" />
              <label [class]="labelClasses()" for="radio-{{ size }}-two">two</label>
              <input
                class="btn-check"
                id="radio-{{ size }}-three"
                type="radio"
                value="three"
                [checked]="form().value() === 'three'"
                disabled
              />
              <label [class]="labelClasses()" for="radio-{{ size }}-three">three</label>
              <input class="btn-check" [formField]="form" id="radio-{{ size }}-four" type="radio" value="four" />
              <label [class]="labelClasses()" for="radio-{{ size }}-four">four</label>
            </div>
          </form>
        </div>
      }
    </div>
    <button (click)="reset()">Reset</button>
  `,
  imports: [FormField]
})
export class LegacyButtonGroupRadio {
  readonly sizes = ['sm', 'md', 'lg'] as const;
  readonly orientation = input<'horizontal' | 'vertical'>();
  readonly spaced = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly mirror = input(false, { transform: booleanAttribute });
  readonly appearance = input<'outline' | 'solid'>();
  readonly initialValue = input('');
  readonly model = linkedSignal(() => this.initialValue());
  readonly forms = this.sizes.map(() => {
    const f = form(this.model, (schemaPath) => {
      required(schemaPath, {
        message: 'Please select an option.',
        when: () => !this.disabled() && this.required()
      });
      validate(schemaPath, () => {
        return this.invalid() ? { kind: 'invalid', message: 'Invalid value' } : undefined;
      });
      disabled(schemaPath, { when: this.disabled });
    });
    const labelClasses = computed(() => {
      return `btn ${this.mirror() ? 'df-' : ''}btn${this.appearance() === 'solid' ? '' : '-outline'}-primary${this.mirror() ? '-mirror' : ''}`;
    });
    return { form: f, labelClasses };
  });
  reset(): void {
    this.model.set('');
    this.forms.forEach(({ form }) => form().reset());
  }
}
