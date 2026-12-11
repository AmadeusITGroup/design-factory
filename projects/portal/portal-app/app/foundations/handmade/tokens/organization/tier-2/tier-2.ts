import { Component, inject } from '@angular/core';
import { DfdTokenExampleComponent } from '../../shared/token-example.component';
import { TokensService } from '@design-factory/df-portal-common/services/tokens';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';

@Component({
  selector: 'df-demo-design-tokens-tier-2',
  templateUrl: './tier-2.html',
  imports: [DfdTokenExampleComponent, DfAccordion, DfAccordionItem, DfAccordionItemTitle, DfAccordionItemBody]
})
export class DfdDesignTokensTier2 {
  readonly exampleTokens = [
    { path: 'df/color/primary/main/default/background', figmaName: 'sky60' },
    { path: 'df/color/primary/soft/default/background', figmaName: 'sky20' },
    { path: 'df/color/danger/main/default/background', figmaName: 'crimson60' },
    { path: 'df/color/danger/soft/default/background', figmaName: 'crimson20' }
  ];
  private readonly tokensService = inject(TokensService);

  getTier2TokenColorValue(path: string) {
    return this.tokensService.getTokenValue(path, 2);
  }
}
