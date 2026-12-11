import { Component } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap';
import { DfTooltip } from '@design-factory/angular/tooltip';

@Component({
  selector: 'app-label-tooltip',
  imports: [NgbTooltip, DfTooltip],
  template: `
    <label for="item-select"
      >Available to
      <span class="mandatory-indicator" aria-hidden="true">*</span>
      <span
        class="fa-info-circle fa-solid ps-1 text-gray-600"
        ngbTooltip="Select where you want to make this app available for administration"
      ></span>
    </label>

    <div class="mb-5">
      <label class="form-label" for="availability" i18n="@@availability">Available to
        <span class="fa-circle-info" dfTooltip="Choose the available products" i18n-dfTooltip="@@availability.help"></span>
      </label>
      <input class="form-control" id="availability" />
    </div>

    <label class="col-form-label col-form-label-sm" for="products">Products
      <i class="fa-info-circle" [ngbTooltip]="'Choose a product'"></i>
    </label>
    <input class="form-control" id="products" />

    <label class="form-label" for="dynamic">Dynamic text
      <span class="fa-circle-info" dfTooltip="Advice for {{ target }}"></span>
    </label>

    <ng-template #tooltipTemplate>Help with <strong>formatting</strong></ng-template>
    <label class="form-label" for="template">Template help
      <span class="fa-info-circle" [ngbTooltip]="tooltipTemplate"></span>
    </label>
    <label class="form-label" for="expression">Unknown tooltip expression
      <span class="fa-info-circle" [ngbTooltip]="helpText"></span>
    </label>
    <label class="form-label" for="custom">Custom placement
      <span class="fa-info-circle" dfTooltip="Help" dfTooltipPlacement="bottom"></span>
    </label>
  `
})
export class LabelTooltipComponent {
  target = 'products';
  helpText = 'Help';
}
