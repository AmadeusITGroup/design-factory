import { DfAddonEnd, DfAddonText, DfInput, DfInputGroup, DfNumberInput } from '@design-factory/angular/input';
import { DfLabel } from '@design-factory/angular/form-field';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-skipped-group',
  imports: [FormsModule, DfAddonEnd, DfAddonText, DfInput, DfInputGroup, DfLabel, DfNumberInput],
  template: `
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-label class="mb-3" for="referenced">Native reference</df-label>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-input-group>
      <!-- TODO(df-migration input.native-reference): #nativeInput now resolves to DfInput instead of HTMLInputElement. Review template and TypeScript consumers: focus() is supported, but native blur(), select(), value access and view queries may need adapting. -->
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input id="referenced" #nativeInput (keyup.enter)="nativeInput.blur()"  dfInput/>
      <button class="btn btn-primary" type="button" dfAddonEnd>Search</button>
    </df-input-group>

    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: surrounding input group, floating label, inherited size, or validation state needs review; input group host, references, or dynamic classes need review; input group has external validation, layout, or disabled/readonly styling. -->
    <div class="input-group" [class.is-invalid]="invalid">
      <input class="form-control" [(ngModel)]="query" />
      <span class="input-group-text">External validation</span>
    </div>

    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: addon wrapper has behavior, attributes, or multiple children that cannot be discarded. -->
    <div class="input-group">
      <input class="form-control df-input-withicon" [(ngModel)]="query" />
      <div class="input-group-append" [class.df-is-empty]="!query" (click)="clear()">
        <button class="input-group-text fa-times"><span class="visually-hidden">Clear text</span></button>
      </div>
    </div>

    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: input group requires exactly one unconditional direct input; unsupported input-group addon "textarea"; unsupported input-group addon "input". -->
    <div class="input-group">
      @if (multiline) {
        <textarea class="form-control" [(ngModel)]="query"></textarea>
      } @else {
        <input class="form-control" [(ngModel)]="query" />
      }
    </div>

    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: input group requires exactly one unconditional direct input; unsupported input-group addon "input". -->
    <div class="input-group">
      <input class="form-control" [(ngModel)]="name" />
      <input class="form-control" [(ngModel)]="query" />
      <span class="input-group-text">Pair</span>
    </div>

    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-input-group>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input type="number" [(ngModel)]="amount"  dfNumberInput/>
      <df-addon-text dfAddonEnd>%</df-addon-text>
    </df-input-group>

    <div class="input-group">
      <input class="form-control" ngbDatepicker #dateInput (change)="dateInput.focus()" />
      <button class="input-group-text fa-calendar" type="button">Toggle datepicker</button>
    </div>

    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: conditional addon branches need a single root for Angular named-slot projection. -->
    <div class="input-group">
      <input class="form-control" />
      @if (query) {
        <div class="input-group-append"><button class="input-group-text" (click)="clear()">Clear</button></div>
        <div class="input-group-append"><button class="input-group-text" (click)="next()">Next</button></div>
      }
    </div>

    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: addon wrapper has behavior, attributes, or multiple children that cannot be discarded. -->
    <div class="input-group">
      <input class="form-control" />
      <div class="input-group-append" id="keep-wrapper"><span class="input-group-text">Keep wrapper ID</span></div>
    </div>

    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: converted addon references or dynamic classes need review. -->
    <div class="input-group">
      <input class="form-control" />
      <span class="input-group-text" #nativeAddon>{{ nativeAddon.textContent }}</span>
    </div>
  `
})
export class SkippedGroupComponent {
  query = '';
  name = '';
  amount = 0;
  invalid = false;
  multiline = false;
  clear() { this.query = ''; }
  next() {}
}
