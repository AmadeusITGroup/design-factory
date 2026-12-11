import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  template: `
    <form class="p-3 d-flex flex-column gap-5">
      <div class="form-sm">
        <label for="textarea-id-sm" class="form-label">Small</label>
        <textarea
          id="textarea-id-sm"
          class="form-control"
          rows="3"
          placeholder="Tell us what you think"
          [formField]="form"
        ></textarea>
      </div>
      <div>
        <label for="textarea-id" class="form-label">Medium</label>
        <textarea
          id="textarea-id"
          class="form-control no-resize"
          rows="3"
          placeholder="Tell us what you think"
          [formField]="form"
        ></textarea>
      </div>
      <div class="form-lg">
        <label for="textarea-id-lg" class="form-label">Large</label>
        <textarea
          id="textarea-id-lg"
          class="form-control"
          rows="3"
          placeholder="Tell us what you think"
          [formField]="form"
        ></textarea>
      </div>
    </form>
  `
})
export class LegacyTextAreaSizes {
  readonly model = signal('');
  readonly form = form(this.model);
}
