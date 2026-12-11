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
  selector: 'df-demo-design-tokens-tier-1',
  templateUrl: './tier-1.html',
  imports: [DfdTokenExampleComponent, DfAccordion, DfAccordionItem, DfAccordionItemTitle, DfAccordionItemBody]
})
export class DfdDesignTokensTier1 {
  readonly exampleTokens = [
    { path: 'df/theme/primary/60', figmaName: 'sky60' },
    { path: 'df/theme/primary/20', figmaName: 'sky20' },
    { path: 'df/theme/danger/60', figmaName: 'crimson60' },
    { path: 'df/theme/danger/20', figmaName: 'crimson20' }
  ];
  private readonly tokensService = inject(TokensService);

  getTier1TokenValue(path: string) {
    return this.tokensService.getTokenValue(path, 1);
  }
}
