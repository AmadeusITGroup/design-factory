import { Component } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-layout-input',
  imports: [FormsModule, ReactiveFormsModule],
  template: `
    <div class="form-group row mb-5">
      <label class="col-sm-3 col-form-label col-form-label-sm" [attr.for]="controlId" i18n="@@name">Name</label>
      <div class="col-sm-9">
        <input [id]="controlId" class="form-control form-control-sm" [formControl]="name" required />
      </div>
    </div>

    <div class="row mb-5">
      <label class="col-sm-3 col-form-label col-form-label-lg" for="large-grid">Large grid field</label>
      <div class="col-sm-9">
        <input class="form-control form-control-lg" id="large-grid" />
      </div>
    </div>

    <div class="mb-5">
      <label class="col-form-label col-form-label-lg" for="large-field">Large field</label>
      <input class="form-control form-control-lg" id="large-field" />
    </div>

    <div class="mb-5">
      <label class="form-label" for="literal-star"><span i18n="@@code">Code</span>*</label>
      <input class="form-control" id="literal-star" required />
    </div>

    @if (show) {
      @for (item of items; track item.id) {
        <div class="mb-3">
          <!-- Keep the app's annotation. -->
          <label class="form-label" for="field-{{ item.id }}">Field {{ item.id }}</label>
          <input class="form-control" id="field-{{item.id}}" [(ngModel)]="item.value" />
        </div>
      }
    }

    <ng-template #fieldTemplate>
      <label class="form-label" for="template-input">Template input</label>
      <input class="form-control" id="template-input" />
    </ng-template>
  `
})
export class LayoutInputComponent {
  controlId = 'name';
  name = new FormControl('', { nonNullable: true });
  show = true;
  items = [{ id: 'first', value: '' }];
}
