import { Component, input } from '@angular/core';

@Component({
  template: `
    <div class="p-3 d-grid gap-5">
      @for (size of sizes; track size) {
        <section [attr.aria-labelledby]="size + '-heading'">
          <h2 [id]="size + '-heading'" class="fs-6">{{ size }}</h2>
          @for (multiple of [false, true]; track multiple) {
            <div class="mb-3">
              <label [for]="size + '-' + multiple" class="form-label">
                {{ multiple ? 'Multiple selection' : 'Single selection' }}
              </label>
              <select
                [id]="size + '-' + multiple"
                class="form-select"
                [class.form-select-sm]="size === 'sm'"
                [class.form-select-lg]="size === 'lg'"
                [class.is-invalid]="state() === 'invalid'"
                [multiple]="multiple"
                [disabled]="state() === 'disabled'"
                [attr.aria-invalid]="state() === 'invalid' ? 'true' : null"
                [attr.aria-describedby]="state() === 'invalid' ? size + '-' + multiple + '-error' : null"
              >
                <option value="paris" selected>Paris</option>
                <option value="london">London</option>
                <option value="lyon">Lyon</option>
                <option value="rome">Rome</option>
                <option value="berlin" disabled>Berlin</option>
              </select>
              @if (state() === 'invalid') {
                <div [id]="size + '-' + multiple + '-error'" class="invalid-feedback">
                  Please provide a valid selection.
                </div>
              }
            </div>
          }
        </section>
      }
    </div>
  `
})
export class LegacySelectNative {
  readonly state = input('default');
  readonly sizes = ['sm', 'md', 'lg'];
}
