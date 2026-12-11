import { Component, computed, inject, signal } from '@angular/core';
import { TokensService } from '@design-factory/df-portal-common/services/tokens';
import { DfdDesignTokensAllTokensSection } from '../accordionSection.component';

@Component({
  selector: 'df-demo-design-tokens-all-tokens-tier-1',
  template: `
    @for (section of sections; track section.title; let index = $index) {
      <df-demo-design-all-tokens-section
        [title]="section.title"
        [tokenList]="section.tokens()"
        [description]="section.description"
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
export class DfdDesignTokensAllTokensTier1 {
  private readonly tokenService = inject(TokensService);

  readonly sections = [
    {
      title: 'Main',
      tokens: computed(() => {
        return Object.entries(this.tokenService.getTokensGroupedByDepth(1, 'theme', 2)());
      }),
      description: '',
      tokenIcon: 'fa-palette'
    },
    {
      title: 'Typography',
      tokens: computed(() => Object.entries(this.tokenService.getTokensGroupedByDepth(1, 'typo', 2)())),
      description: 'These tokens are applied to typography',
      tokenIcon: 'fa-text'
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
