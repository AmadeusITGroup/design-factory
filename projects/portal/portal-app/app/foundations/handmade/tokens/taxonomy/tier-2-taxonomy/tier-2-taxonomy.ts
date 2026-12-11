import { Component, signal } from '@angular/core';
import { DfBadge } from '@design-factory/angular/badge';
import { NgOptimizedImage } from '@angular/common';
import { TAXONOMY_MAP } from '../taxonomyMap';
import { DfdDesignTokensFullScreenComponent } from '../fullScreenImage.component';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';

@Component({
  selector: 'df-demo-design-tokens-tier-2-taxonomy',
  templateUrl: './tier-2-taxonomy.html',
  imports: [
    DfBadge,
    NgOptimizedImage,
    DfdDesignTokensFullScreenComponent,
    DfAccordion,
    DfAccordionItem,
    DfAccordionItemTitle,
    DfAccordionItemBody
  ]
})
export class DfdDesignTokensTier2Taxonomy {
  readonly klasses: string[] = [
    'System',
    'Category',
    'Concept',
    'Status',
    'Element',
    'Modifier',
    'State',
    'Scale',
    'Property'
  ];
  protected readonly TAXONOMY_MAP = TAXONOMY_MAP;
  protected readonly isImageFullScreen = signal<boolean>(false);
}
