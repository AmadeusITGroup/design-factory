import { Component } from '@angular/core';
import { DfBadge } from '@design-factory/angular/badge';

@Component({
  selector: 'df-demo-design-tokens-taxonomy',
  templateUrl: './taxonomy.html',
  imports: [DfBadge],
  styles: `
    img {
      aspect-ratio: 770/423;
    }

    @media (max-width: 676px) {
      img {
        aspect-ratio: 716/545;
      }
    }
  `
})
export class DfdDesignTokensTaxonomy {
  readonly tier2Classes: string[] = [
    'System',
    'Mode',
    'Category',
    'Concept',
    'Status',
    'Element',
    'Modifier',
    'State',
    'Scale',
    'Property'
  ];
  readonly tier3Classes: string[] = [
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
  readonly tier2ClassesV2: string[] = [
    'Mode',
    'Scale',
    'Category',
    'Element',
    'Concept',
    'Property',
    'State',
    'Modifier',
    'System'
  ];
  readonly tier2Variants: string[] = [
    'primary',
    'danger',
    'success',
    'warning',
    'informative',
    'tip',
    'neutral',
    'chromatic1',
    'chromatic2'
  ];
}
