import { Component, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';
import { DfRadioButton, DfRadioButtonGroup } from '@design-factory/angular/buttongroup/radiobutton';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'df-demo-accordion-addons-subtitle',
  templateUrl: './accordion-addons-subtitle.html',
  styles: `
    .demo-grid-columns {
      grid-template-columns: auto auto;
    }
  `,
  imports: [
    DfAccordion,
    DfAccordionItem,
    DfAccordionItemBody,
    DfAccordionItemTitle,
    FormsModule,
    DfSeparator,
    DfLabel,
    DfRadioButtonGroup,
    DfRadioButton
  ]
})
export class DfDemoAccordionAddonsSubtitle {
  protected readonly subtitleType = signal<'block' | 'inline' | 'none'>('none');
  protected readonly addon = signal<'none' | 'icon' | 'number'>('none');
  protected readonly arrowPosition = signal<'start' | 'end'>('end');

  constructor() {
    effect(() => {
      if (this.addon() !== 'none' && this.arrowPosition() === 'start') {
        this.arrowPosition.set('end');
      }
    });
  }
}
