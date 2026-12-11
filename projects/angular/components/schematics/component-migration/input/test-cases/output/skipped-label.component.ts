import { DfInput } from '@design-factory/angular/input';
import { DfLabel } from '@design-factory/angular/form-field';
import { Component, Directive, input } from '@angular/core';

@Directive({ selector: '[prefixId], [prefixFor]' })
export class PrefixDirective {
  readonly prefixId = input<string>();
  readonly prefixFor = input<string>();
}

@Component({
  selector: 'app-skipped-label',
  imports: [PrefixDirective, DfInput, DfLabel],
  template: `
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: unsupported binding or directive "prefixFor"; label requires a non-empty for association. -->
    <label prefixFor="street-{{ index }}" i18n="@@street">Street</label>
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: unsupported binding or directive "prefixId". -->
    <input class="form-control" prefixId="street-{{ index }}" />

    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: label requires a non-empty for association. -->
    <label class="form-label">No association</label>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-label class="mb-3" for="missing">Missing target</df-label>
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: duplicate id/for targets need review. -->
    <label class="form-label" for="duplicate">Duplicate target</label>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input id="duplicate"  dfInput/>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input id="duplicate"  dfInput/>

    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: label references or event listeners depend on the native label host. -->
    <label class="form-label" for="event-label" (click)="clicked()">Clickable label</label>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input id="event-label"  dfInput/>
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: label references or event listeners depend on the native label host. -->
    <label #nativeLabel class="form-label" for="reference-label">Referenced label</label>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input id="reference-label" (click)="nativeLabel.focus()"  dfInput/>
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: label ARIA attributes need to target the inner native label. -->
    <label class="form-label" for="aria-label" aria-label="Custom accessible name">ARIA label</label>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input id="aria-label"  dfInput/>

    <div class="mb-3">
      <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
      <!-- TODO(df-migration input.unsupported-reason): Not migrated because: conditional or customized mandatory indicator needs review. -->
      <label class="form-label" for="conditional">
        Conditional indicator
        @if (required) { <span class="mandatory-indicator" aria-hidden="true">*</span> }
      </label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input id="conditional" [required]="required"  dfInput/>
    </div>
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: interactive or bound label content needs review. -->
    <label class="form-label" for="interactive">More information <button (click)="clicked()">Help</button></label>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input id="interactive"  dfInput/>
  `
})
export class SkippedLabelComponent {
  index = 0;
  required = true;
  clicked() {}
}
