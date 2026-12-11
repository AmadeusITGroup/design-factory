import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  template: `
    <form class="p-3 d-flex flex-column gap-5">
      @for (supportedInputType of supportedInputTypes; track supportedInputType) {
        <div>
          <label [for]="'input-' + supportedInputType" class="form-label">Input type="{{ supportedInputType }}"</label>
          <input
            [id]="'input-' + supportedInputType"
            [type]="supportedInputType"
            [formField]="form"
            class="form-control"
            placeholder="Placeholder"
          />
        </div>
      }
    </form>
  `,
  imports: [FormField]
})
export class LegacyInputVariants {
  private readonly model = signal('');
  readonly form = form(this.model);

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
