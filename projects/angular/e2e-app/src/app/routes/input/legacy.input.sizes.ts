import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  template: `
    <form class="p-3 d-flex flex-column gap-5">
      <div class="form-sm">
        <label for="input-id-sm" class="form-label">Small</label>
        <div class="input-group mb-3">
          <div class="input-group-prepend" (click)="searchInputSm.focus()" aria-hidden="true">
            <span class="input-group-text fa-light fa-search"></span>
          </div>
          <input
            type="search"
            id="input-id-sm"
            [formField]="form"
            class="form-control df-input-withicon"
            placeholder="Placeholder"
            #searchInputSm
          />
          <div class="input-group-append" [class.df-is-empty]="model() === ''">
            <button
              class="input-group-text fa-light fa-times"
              (click)="model.set(''); searchInputSm.focus()"
              aria-label="Clear text"
            ></button>
          </div>
        </div>
        <input
          class="form-control mb-3"
          type="search"
          aria-label="input-standalone-sm"
          [formField]="form"
          placeholder="Placeholder"
        />
        <div class="input-group input-group-sm">
          <span class="input-group-text" id="inputgroup-basic-label-append-sm">https://example.com/users/</span>
          <input
            type="text"
            class="form-control"
            aria-label="Example input group"
            name="input-addon-small"
            placeholder="pmokorok"
            aria-describedby="inputgroup-basic-label-append-sm"
          />
        </div>
      </div>
      <div>
        <label for="input-id" class="form-label">Medium</label>
        <div class="input-group mb-3">
          <div class="input-group-prepend" (click)="searchInput.focus()" aria-hidden="true">
            <span class="input-group-text fa-light fa-search"></span>
          </div>
          <input
            type="search"
            id="input-id"
            [formField]="form"
            class="form-control df-input-withicon"
            placeholder="Placeholder"
            #searchInput
          />
          <div class="input-group-append" [class.df-is-empty]="model() === ''">
            <button
              class="input-group-text fa-light fa-times"
              (click)="model.set(''); searchInput.focus()"
              aria-label="Clear text"
            ></button>
          </div>
        </div>
        <input
          class="form-control mb-3"
          type="search"
          aria-label="input-standalone"
          [formField]="form"
          placeholder="Placeholder"
        />
        <div class="input-group">
          <span class="input-group-text" id="inputgroup-basic-label-append">https://example.com/users/</span>
          <input
            type="text"
            class="form-control"
            aria-label="Example input group"
            name="input-addon"
            placeholder="pmokorok"
            aria-describedby="inputgroup-basic-label-append"
          />
        </div>
      </div>
      <div class="form-lg">
        <label for="input-id-lg" class="form-label">Large</label>
        <div class="input-group mb-3">
          <div class="input-group-prepend" (click)="searchInputLg.focus()" aria-hidden="true">
            <span class="input-group-text fa-light fa-search"></span>
          </div>
          <input
            type="search"
            id="input-id-lg"
            [formField]="form"
            class="form-control df-input-withicon"
            placeholder="Placeholder"
            #searchInputLg
          />
          <div class="input-group-append" [class.df-is-empty]="model() === ''">
            <button
              class="input-group-text fa-light fa-times"
              (click)="model.set(''); searchInputLg.focus()"
              aria-label="Clear text"
            ></button>
          </div>
        </div>
        <input
          class="form-control mb-3"
          type="search"
          aria-label="input-standalone-lg"
          [formField]="form"
          placeholder="Placeholder"
        />
        <div class="input-group input-group-lg">
          <span class="input-group-text" id="inputgroup-basic-label-append-lg">https://example.com/users/</span>
          <input
            type="text"
            class="form-control"
            aria-label="Example input group"
            name="input-addon-large"
            placeholder="pmokorok"
            aria-describedby="inputgroup-basic-label-append-lg"
          />
        </div>
      </div>
    </form>
  `
})
export class LegacyInputSizes {
  readonly model = signal('');
  readonly form = form(this.model);
}
