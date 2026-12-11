import { Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';

@Component({
  selector: 'app-textarea-input',
  imports: [FormsModule, ReactiveFormsModule, FormField, DfFormField, DfLabel],
  template: `
    <form>
      <div class="mb-5">
        <label class="form-label" for="resizable">Resizable multiline example</label>
        <textarea class="form-control" id="resizable" rows="3" placeholder="Tell us what you think"></textarea>
      </div>
      <div class="mb-5">
        <label class="form-label" for="fixed">Multiline example</label>
        <textarea style="resize: none" class="form-control" id="fixed" [rows]="rows" cols="40" wrap="soft"
          [(ngModel)]="description" name="description" [ngModelOptions]="{ standalone: true }"
          (input)="record($event)" (change)="record($event)" (blur)="record($event)"></textarea>
      </div>
      <fieldset disabled>
        <div class="mb-5">
          <label class="form-label" for="disabled-description">Disabled multiline</label>
          <textarea class="form-control" id="disabled-description" rows="3" disabled>Disabled multiline</textarea>
        </div>
      </fieldset>
      <div class="mb-5">
        <label class="form-label" for="readonly-description">Readonly multiline</label>
        <textarea class="form-control" id="readonly-description" rows="3" [readOnly]="readonly()"
          i18n="@@readonly.description">Readonly &amp; &quot;translated&quot; multiline</textarea>
      </div>
    </form>

    <section class="form-sm">
      <div class="mb-5">
        <label class="form-label" for="small-description">Small multiline</label>
        <textarea class="form-control no-resize" id="small-description" rows="3" [formControl]="control"
          aria-describedby="small-description-help"></textarea>
        <small class="form-text text-muted" id="small-description-help">Enter your description.</small>
      </div>
    </section>
    <div class="row form-lg">
      <label class="col-form-label col-sm-3" for="large-description">Large multiline</label>
      <div class="col-sm-9">
        <textarea class="form-control no-resize" id="large-description" [formField]="fields.description"></textarea>
      </div>
    </div>
    <textarea class="form-control form-control-sm" rows="3" #descriptionInput
      (keyup.enter)="descriptionInput.focus()" aria-label="Description"></textarea>
    <textarea class="form-control" aria-label="Greeting" i18n="@@greeting">Hello {{ description // i18n(ph="DESCRIPTION") }} &amp; welcome.</textarea>
    <textarea class="form-control" aria-label="Multiline text">
First line
  Second line</textarea>

    <df-form-field>
      <df-label>Partially migrated textarea</df-label>
      <textarea class="form-control" rows="3" aria-describedby="partial-help"></textarea>
      <span class="form-text" id="partial-help">{{ help }}</span>
    </df-form-field>
    <textarea class="form-control is-invalid" rows="3" aria-invalid="true">Invalid</textarea>
    <textarea class="form-control" appAutoSize rows="3"></textarea>
    <textarea class="form-control" [(ngModel)]="description">Conflicting default text</textarea>
    <div i18n="@@whole.description"><textarea class="form-control">Part of the whole translation</textarea></div>
    <div class="input-group">
      <textarea class="form-control" rows="3"></textarea>
      <span class="input-group-text">Unsupported addon</span>
    </div>
  `
})
export class TextareaInputComponent {
  description = '';
  rows = 3;
  help = 'Keep the description concise.';
  readonly readonly = signal(true);
  readonly control = new FormControl('', { nonNullable: true });
  readonly model = signal({ description: '' });
  readonly fields = form(this.model);
  record(_event: Event) {}
}
