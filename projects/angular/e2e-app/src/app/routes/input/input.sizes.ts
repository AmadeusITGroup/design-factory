import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { DfInputGroup, DfInputClear, DfInput, DfAddonText, DfAddonStart } from '@design-factory/angular/input';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  imports: [FormField, DfFormField, DfLabel, DfInputGroup, DfIcon, DfInputClear, DfInput, DfAddonText, DfAddonStart],
  template: `
    <form class="form-layout">
      <div class="inner-layout">
        <df-form-field size="sm">
          <df-label>Small</df-label>
          <df-input-group>
            <df-icon class="fal fa-search" />
            <input type="search" id="input-id-sm" [formField]="form" placeholder="Placeholder" dfInput />
            <df-input-clear />
          </df-input-group>
        </df-form-field>
        <input
          type="search"
          aria-label="input-standalone-sm"
          [formField]="form"
          placeholder="Placeholder"
          dfInput
          dfSize="sm"
        />
        <df-input-group size="sm">
          <df-addon-text dfAddonStart id="inputgroup-basic-label-append-sm">https://example.com/users/</df-addon-text>
          <input
            id="input-id-sm"
            [formField]="form"
            placeholder="pmokorok"
            dfInput
            aria-label="Example input group"
            aria-describedby="inputgroup-basic-label-append-sm"
          />
        </df-input-group>
      </div>
      <div class="inner-layout">
        <df-form-field>
          <df-label>Medium</df-label>
          <df-input-group>
            <df-icon class="fal fa-search" />
            <input type="search" id="input-id-sm" [formField]="form" placeholder="Placeholder" dfInput />
            <df-input-clear />
          </df-input-group>
        </df-form-field>
        <input type="search" aria-label="input-standalone" [formField]="form" placeholder="Placeholder" dfInput />
        <df-input-group>
          <df-addon-text dfAddonStart id="inputgroup-basic-label-append">https://example.com/users/</df-addon-text>
          <input
            id="input-id-sm"
            [formField]="form"
            placeholder="pmokorok"
            dfInput
            aria-label="Example input group"
            aria-describedby="inputgroup-basic-label-append"
          />
        </df-input-group>
      </div>
      <div class="inner-layout">
        <df-form-field size="lg">
          <df-label>Large</df-label>
          <df-input-group>
            <df-icon class="fal fa-search" />
            <input type="search" id="input-id-sm" [formField]="form" placeholder="Placeholder" dfInput />
            <df-input-clear />
          </df-input-group>
        </df-form-field>
        <input
          type="search"
          aria-label="input-standalone-lg"
          [formField]="form"
          placeholder="Placeholder"
          dfInput
          dfSize="lg"
        />
        <df-input-group size="lg">
          <df-addon-text dfAddonStart id="inputgroup-basic-label-append-lg">https://example.com/users/</df-addon-text>
          <input
            id="input-id-sm"
            [formField]="form"
            placeholder="pmokorok"
            dfInput
            aria-label="Example input group"
            aria-describedby="inputgroup-basic-label-append-lg"
          />
        </df-input-group>
      </div>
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
  `
})
export class InputSizes {
  readonly model = signal('');
  readonly form = form(this.model);
}
