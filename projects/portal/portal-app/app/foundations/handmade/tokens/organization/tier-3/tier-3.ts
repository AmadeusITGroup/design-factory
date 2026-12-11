import { Component, inject } from '@angular/core';
import { TokensService } from '@design-factory/df-portal-common/services/tokens';
import { DfdTokenExampleComponent } from '../../shared/token-example.component';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';

@Component({
  selector: 'df-demo-design-tokens-tier-3',
  templateUrl: './tier-3.html',
  imports: [DfdTokenExampleComponent, DfAccordion, DfAccordionItem, DfAccordionItemTitle, DfAccordionItemBody]
})
export class DfdDesignTokensTier3 {
  readonly exampleTokens = [
    { path: 'df/button/solid/basic/color/primary/default/background', figmaName: 'sky60' },
    { path: 'df/button/solid/basic/color/primary/hovered/background', figmaName: 'sky80' },
    { path: 'df/button/solid/basic/color/danger/default/background', figmaName: 'crimson60' },
    { path: 'df/button/solid/basic/color/danger/hovered/background', figmaName: 'crimson80' }
  ];
  private readonly tokensService = inject(TokensService);

  getTier3TokenColorComponentValue(path: string) {
    return this.tokensService.getTokenValue(path, 3);
  }
}
