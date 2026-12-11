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
  selector: 'df-demo-design-tokens-tier-0',
  templateUrl: './tier-0.html',
  imports: [DfdTokenExampleComponent, DfAccordion, DfAccordionItem, DfAccordionItemTitle, DfAccordionItemBody]
})
export class DfdDesignTokensTier0 {
  readonly exampleTokens = [
    'df/colorPalette/sky/60',
    'df/colorPalette/sky/20',
    'df/colorPalette/crimson/60',
    'df/colorPalette/crimson/20'
  ];
  private readonly tokensService = inject(TokensService);

  getTier0TokenValue(path: string) {
    return this.tokensService.getTokenValue(path, 0);
  }

  getFigmaName(path: string): string {
    const [, colorName, value] = path.split('/');
    return `${colorName}${value}`;
  }
}
