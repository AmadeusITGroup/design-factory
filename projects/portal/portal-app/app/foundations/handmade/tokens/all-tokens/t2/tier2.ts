import { Component, computed, inject, signal } from '@angular/core';
import { Token, TokensService } from '@design-factory/df-portal-common/services/tokens';
import { DfdDesignTokensAllTokensSection } from '../accordionSection.component';

@Component({
  selector: 'df-demo-design-tokens-all-tokens-tier-2',
  template: `
    @for (section of sections; track section.title; let index = $index) {
      <df-demo-design-all-tokens-section
        [title]="section.title"
        [tokenList]="section.tokens()"
        [tokenIcon]="section.tokenIcon"
        (isSectionHidden)="updateHiddenSections(index, $event)"
      />
    }
    @if (allSectionsHidden()) {
      <p>There are no tokens satisfying the filtering criteria for this tier.</p>
    }
  `,
  imports: [DfdDesignTokensAllTokensSection]
})
export class DfdDesignTokensAllTokensTier2 {
  private readonly tokenService = inject(TokensService);

  readonly sections = [
    {
      title: 'Border Radius',
      tokens: computed(() => Object.entries(this.tokenService.getTokensGroupedByDepth(2, 'borderRadius', 2)())),
      tokenIcon: 'fa-vector-square'
    },
    {
      title: 'Spacing',
      //sorting the tokens by the number at the end of the path
      tokens: computed(
        () =>
          // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
          Object.entries(this.tokenService.getTokensGroupedByDepth(2, 'spacing', 1)()).map(([key, value]) => {
            return [
              key,
              value.sort(
                (a, b) => parseInt(a.path.split('/').at(-1) ?? '0') - parseInt(b.path.split('/').at(-1) ?? '0')
              )
            ];
          }) as [string, Token[]][]
      ),
      tokenIcon: 'fa-ruler'
    }
  ];

  private readonly hiddenSections = Array.from({ length: this.sections.length }, () => signal(false));
  readonly allSectionsHidden = computed(() => {
    return this.hiddenSections.every((isSectionHidden) => isSectionHidden());
  });

  updateHiddenSections(index: number, value: boolean) {
    this.hiddenSections[index].set(value);
  }
}
