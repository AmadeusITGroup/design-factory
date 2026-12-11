import { DfTextArea } from '@design-factory/angular/input';
import { Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { DfFormField, DfLabel, DfHint } from '@design-factory/angular/form-field';

@Component({
  selector: 'app-textarea-input',
  imports: [FormsModule, ReactiveFormsModule, FormField, DfFormField, DfLabel, DfHint, DfTextArea],
  template: `
    <form>
      <df-form-field class="mb-5">
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <df-label>Resizable multiline example</df-label>
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <textarea id="resizable" rows="3" placeholder="Tell us what you think" dfTextArea></textarea>
      </df-form-field>
      <df-form-field class="mb-5">
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <df-label>Multiline example</df-label>
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <textarea style="resize: none" id="fixed" [rows]="rows" cols="40" wrap="soft"
          [(ngModel)]="description" name="description" [ngModelOptions]="{ standalone: true }"
          (input)="record($event)" (change)="record($event)" (blur)="record($event)" dfTextArea></textarea>
      </df-form-field>
      <fieldset disabled>
        <df-form-field class="mb-5">
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <df-label>Disabled multiline</df-label>
          <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
          <textarea id="disabled-description" rows="3" disabled dfTextArea value="Disabled multiline"></textarea>
        </df-form-field>
      </fieldset>
      <df-form-field class="mb-5">
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <df-label>Readonly multiline</df-label>
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <textarea id="readonly-description" rows="3" [readonly]="readonly()"
          i18n-value="@@readonly.description" dfTextArea value="Readonly &amp; &quot;translated&quot; multiline"></textarea>
      </df-form-field>
    </form>

    <section class="form-sm">
      <df-form-field class="mb-5" size="sm">
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <df-label>Small multiline</df-label>
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <textarea class="no-resize" id="small-description" rows="3" [formControl]="control"
          dfTextArea></textarea>
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <df-hint class="text-muted" id="small-description-help">Enter your description.</df-hint>
      </df-form-field>
    </section>
    <div class="row form-lg">
      <!-- TODO(df-migration input.label-layout): [human] Legacy col-form-label classes were retained to preserve alignment. Change this layout to use df-form-field or explicit grid/spacing, then remove the legacy label classes after checking alignment and sizing. -->
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label class="col-form-label col-sm-3 d-inline-block" for="large-description" size="lg">Large multiline</df-label>
      <div class="col-sm-9">
        <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
        <textarea class="no-resize" id="large-description" [formField]="fields.description" dfSize="lg" dfTextArea></textarea>
      </div>
    </div>
    <!-- TODO(df-migration input.native-reference): #descriptionInput now resolves to DfTextArea instead of HTMLTextAreaElement. Review template and TypeScript consumers: focus() is supported, but native blur(), select(), value access and view queries may need adapting. -->
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <textarea rows="3" #descriptionInput
      (keyup.enter)="descriptionInput.focus()" aria-label="Description" dfTextArea dfSize="sm"></textarea>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <textarea aria-label="Greeting" i18n-value="@@greeting" dfTextArea value="Hello {{ description // i18n(ph=&quot;DESCRIPTION&quot;) }} &amp; welcome."></textarea>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <textarea aria-label="Multiline text" dfTextArea value="First line
  Second line"></textarea>

    <df-form-field>
      <df-label>Partially migrated textarea</df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <textarea rows="3" dfTextArea></textarea>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-hint id="partial-help">{{ help }}</df-hint>
    </df-form-field>
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: explicit "aria-invalid" conflicts with control-managed state; dynamic classes or explicit validation state need a behavior-preserving mapping. -->
    <textarea class="form-control is-invalid" rows="3" aria-invalid="true">Invalid</textarea>
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: unsupported attribute or directive "appAutoSize". -->
    <textarea class="form-control" appAutoSize rows="3"></textarea>
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: textarea content competes with a value or form binding. -->
    <textarea class="form-control" [(ngModel)]="description">Conflicting default text</textarea>
    <div i18n="@@whole.description">
<!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
<!-- TODO(df-migration input.unsupported-reason): Not migrated because: textarea content belongs to an enclosing translation message. -->
<textarea class="form-control">Part of the whole translation</textarea></div>
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: input group requires exactly one unconditional direct input; unsupported input-group addon "textarea". -->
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
