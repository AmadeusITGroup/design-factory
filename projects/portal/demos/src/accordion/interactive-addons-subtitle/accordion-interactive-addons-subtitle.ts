import { Component, signal } from '@angular/core';
import {
  DfAccordion,
  DfAccordionItemBody,
  DfAccordionItemInteractive,
  DfAccordionItemInteractiveSection,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';
import { DfButton } from '@design-factory/angular/button';
import { DfRadioButton, DfRadioButtonGroup } from '@design-factory/angular/buttongroup/radiobutton';
import { DfLabel } from '@design-factory/angular/form-field';
import { DfSeparator } from '@design-factory/angular/separator';
import { DfToggle } from '@design-factory/angular/toggle';

@Component({
  selector: 'df-demo-accordion-interactive-addons-subtitle',
  templateUrl: './accordion-interactive-addons-subtitle.html',
  styles: `
    .demo-grid-columns {
      grid-template-columns: auto auto;
    }
  `,
  imports: [
    DfAccordion,
    DfAccordionItemInteractive,
    DfAccordionItemInteractiveSection,
    DfAccordionItemBody,
    DfAccordionItemTitle,
    DfButton,
    DfSeparator,
    DfLabel,
    DfRadioButtonGroup,
    DfRadioButton,
    DfToggle
  ]
})
export class DfDemoAccordionInteractiveAddonsSubtitle {
  protected readonly interactiveType = signal<'button' | 'toggle'>('button');
  protected readonly subtitleType = signal<'block' | 'none'>('none');
  protected readonly addon = signal<'none' | 'icon' | 'number'>('none');

  protected readonly toggle1 = signal(false);
  protected readonly toggle2 = signal(false);
  protected readonly toggle3 = signal(false);
}
