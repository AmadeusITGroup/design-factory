import { Component, signal } from '@angular/core';
import { DfBadge } from '@design-factory/angular/badge';
import { TAXONOMY_MAP } from '../taxonomyMap';
import { NgOptimizedImage } from '@angular/common';
import { DfdDesignTokensFullScreenComponent } from '../fullScreenImage.component';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';

@Component({
  selector: 'df-demo-design-tokens-tier-3-taxonomy',
  templateUrl: './tier-3-taxonomy.html',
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
export class DfdDesignTokensTier3Taxonomy {
  readonly klasses: string[] = [
    'System',
    'Mode',
    'Component',
    'Variant',
    'Style',
    'Category',
    'Concept',
    'Status',
    'Element',
    'Modifier',
    'State',
    'Property'
  ];
  protected readonly TAXONOMY_MAP = TAXONOMY_MAP;
  protected readonly isImageFullScreen = signal<boolean>(false);
}
