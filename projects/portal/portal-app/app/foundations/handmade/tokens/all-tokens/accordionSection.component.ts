import { Component, computed, input, output, signal } from '@angular/core';
import { DfdAccordionsToken } from './accordionsToken.component';
import { Token } from '@design-factory/df-portal-common/services/tokens';
import { DfButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-demo-design-all-tokens-section',
  template: `
    @if (showAccordions()) {
      <div class="mt-7 d-flex justify-content-between">
        <h3>{{ title() }}</h3>
        <button dfButton appearance="outline" (click)="accordions.collapseAccordion()">Collapse this section</button>
      </div>
      @if (description(); as description) {
        <p class="mt-4 mb-6">
          {{ description }}
        </p>
      }
    }

    <df-demo-accordions-token
      [tokenList]="tokenList()"
      [tokenIcon]="tokenIcon()"
      #accordions
      (accordionCount)="accordionCount.set($event); isSectionHidden.emit($event === 0)"
    />
  `,
  imports: [DfdAccordionsToken, DfButton]
})
export class DfdDesignTokensAllTokensSection {
  readonly tokenList = input.required<[string, Token[] | [string, Token[]][]][]>();
  readonly title = input.required<string>();
  readonly description = input<string>();
  readonly tokenIcon = input('fa-palette');
  readonly isSectionHidden = output<boolean>();
  readonly accordionCount = signal<number>(0);
  readonly showAccordions = computed(() => this.accordionCount() > 0);
}
