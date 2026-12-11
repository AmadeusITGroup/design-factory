import { afterNextRender, Component, input, viewChild } from '@angular/core';
import { DfModal, DfModalHeader, type DfModalWidth } from '@design-factory/angular/modal';

const WIDTH_LABELS: Record<DfModalWidth, string> = {
  sm: 'Small',
  md: 'Default',
  lg: 'Large',
  xl: 'Extra large'
};

@Component({
  selector: 'app-modal-sizes',
  imports: [DfModal, DfModalHeader],
  template: `
    <df-modal #modal centered [width]="width()">
      <ng-template>
        <df-modal-header>{{ widthLabels[width() ?? 'md'] }}</df-modal-header>
      </ng-template>
    </df-modal>
  `
})
export class ModalSizes {
  readonly width = input<DfModalWidth>();
  protected readonly widthLabels = WIDTH_LABELS;

  private readonly modal = viewChild.required(DfModal);

  constructor() {
    afterNextRender(() => this.modal().open());
  }
}
