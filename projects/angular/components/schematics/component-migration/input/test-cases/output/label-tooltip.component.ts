import { DfInput } from '@design-factory/angular/input';
import { DfFormField, DfLabel } from '@design-factory/angular/form-field';
import { Component } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap';
import { DfTooltip } from '@design-factory/angular/tooltip';

@Component({
  selector: 'app-label-tooltip',
  imports: [NgbTooltip, DfTooltip, DfFormField, DfInput, DfLabel],
  template: `
    <!-- TODO(df-migration input.info-aria-label): Fill the df-label infoAriaLabel input with a meaningful accessible name for the information tooltip icon, and translate it when needed. -->
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-label for="item-select"
       class="d-inline-block" required infoTooltip="Select where you want to make this app available for administration">Available to
    </df-label>

    <df-form-field class="mb-5">
      <!-- TODO(df-migration input.info-aria-label): Fill the df-label infoAriaLabel input with a meaningful accessible name for the information tooltip icon, and translate it when needed. -->
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <df-label i18n="@@availability" infoTooltip="Choose the available products" i18n-infoTooltip="@@availability.help">Available to
      </df-label>
      <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
      <input id="availability"  dfInput/>
    </df-form-field>

    <!-- TODO(df-migration input.label-layout): [human] Legacy col-form-label classes were retained to preserve alignment. Change this layout to use df-form-field or explicit grid/spacing, then remove the legacy label classes after checking alignment and sizing. -->
    <!-- TODO(df-migration input.info-aria-label): Fill the df-label infoAriaLabel input with a meaningful accessible name for the information tooltip icon, and translate it when needed. -->
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-label class="col-form-label col-form-label-sm d-inline-block" for="products" size="sm" [infoTooltip]="'Choose a product'">Products
    </df-label>
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <input id="products"  dfInput/>

    <!-- TODO(df-migration input.info-aria-label): Fill the df-label infoAriaLabel input with a meaningful accessible name for the information tooltip icon, and translate it when needed. -->
    <!-- TODO(df-migration input.review): This label or input was migrated automatically. Verify form behavior, spacing, sizing, validation, and accessibility. -->
    <df-label class="mb-3" for="dynamic" infoTooltip="Advice for {{ target }}">Dynamic text
    </df-label>

    <ng-template #tooltipTemplate>Help with <strong>formatting</strong></ng-template>
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: label information tooltip requires one direct information icon with text-only content and no custom behavior; interactive or bound label content needs review. -->
    <label class="form-label" for="template">Template help
      <span class="fa-info-circle" [ngbTooltip]="tooltipTemplate"></span>
    </label>
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: label information tooltip requires one direct information icon with text-only content and no custom behavior; interactive or bound label content needs review. -->
    <label class="form-label" for="expression">Unknown tooltip expression
      <span class="fa-info-circle" [ngbTooltip]="helpText"></span>
    </label>
    <!-- TODO(df-migration input.unsupported-structure): [human] This legacy label or input requires review before migration. -->
    <!-- TODO(df-migration input.unsupported-reason): Not migrated because: label information tooltip requires one direct information icon with text-only content and no custom behavior. -->
    <label class="form-label" for="custom">Custom placement
      <span class="fa-info-circle" dfTooltip="Help" dfTooltipPlacement="bottom"></span>
    </label>
  `
})
export class LabelTooltipComponent {
  target = 'products';
  helpText = 'Help';
}
