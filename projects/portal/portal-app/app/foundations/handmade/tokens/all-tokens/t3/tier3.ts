import { Component, computed, inject, signal } from '@angular/core';
import { TokensService } from '@design-factory/df-portal-common/services/tokens';
import { DfdDesignTokensAllTokensSection } from '../accordionSection.component';

@Component({
  selector: 'df-demo-design-tokens-all-tokens-tier-3',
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
export class DfdDesignTokensAllTokensTier3 {
  private readonly icon = 'fa-palette';
  private readonly tokenService = inject(TokensService);
  sections = [
    {
      title: 'Button',
      tokens: this.tokenService.getTier3ButtonTokensGrouped(),
      tokenIcon: this.icon
    },
    {
      title: 'Badge',
      tokens: computed(() => Object.entries(this.tokenService.getTokensGroupedByDepth(3, 'badge', 2)())),
      tokenIcon: this.icon
    },
    {
      title: 'Footer',
      tokens: computed(() => Object.entries(this.tokenService.getTokensGroupedByDepth(3, 'footer', 3)())),
      tokenIcon: this.icon
    },
    {
      title: 'TopNav',
      tokens: computed(() => Object.entries(this.tokenService.getTokensGroupedByDepth(3, 'topnav', 3)())),
      tokenIcon: this.icon
    },
    {
      title: 'Rating',
      tokens: computed(() => Object.entries(this.tokenService.getTokensGroupedByDepth(3, 'rating', 3)())),
      tokenIcon: this.icon
    },
    {
      title: 'Link',
      tokens: computed(() => Object.entries(this.tokenService.getTokensGroupedByDepth(3, 'link', 3, 'footer')())),
      tokenIcon: this.icon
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
