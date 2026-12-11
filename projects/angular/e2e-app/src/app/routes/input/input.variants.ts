import { booleanAttribute, Component, input, signal } from '@angular/core';
import { disabled, form, FormField, readonly } from '@angular/forms/signals';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInput } from '@design-factory/angular/input';

@Component({
  template: `
    <form class="form-layout">
      @for (supportedInputType of supportedInputTypes; track supportedInputType) {
        <df-form-field>
          <df-label>Input type="{{ supportedInputType }}"</df-label>
          <input dfInput [type]="supportedInputType" [formField]="form" placeholder="Placeholder" />
        </df-form-field>
      }
    </form>
  `,
  styles: `
    .form-layout {
      display: flex;
      flex-direction: column;
      gap: var(--df-spacing-5);
      padding: var(--df-spacing-3);
    }
    .inner-layout {
      display: flex;
      flex-direction: column;
      gap: var(--df-spacing-3);
    }
  `,
  imports: [FormField, DfFormField, DfLabel, DfInput]
})
export class InputVariants {
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });

  readonly model = signal('');
  readonly form = form(this.model, (schemaPath) => {
    disabled(schemaPath, { when: this.disabled });
    readonly(schemaPath, { when: this.readonly });
  });

  readonly supportedInputTypes = [
    'date',
    'datetime-local',
    'email',
    'month',
    'number',
    'password',
    'search',
    'tel',
    'text',
    'time',
    'url',
    'week'
  ] as const;
}
