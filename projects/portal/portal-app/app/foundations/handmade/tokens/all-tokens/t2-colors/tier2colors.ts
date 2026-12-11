import { Component, computed, inject, signal } from '@angular/core';
import { TokensService } from '@design-factory/df-portal-common/services/tokens';
import { DfdDesignTokensAllTokensSection } from '../accordionSection.component';

@Component({
  selector: 'df-demo-design-tokens-all-tokens-tier-2-colors',
  template: `
    @for (section of sections; track section.title; let index = $index) {
      <df-demo-design-all-tokens-section
        [title]="section.title"
        [tokenList]="section.tokens()"
        [description]="section.description"
        (isSectionHidden)="updateHiddenSections(index, $event)"
      />
    }
    @if (allSectionsHidden()) {
      <p>There are no tokens satisfying the filtering criteria for this tier.</p>
    }
  `,
  imports: [DfdDesignTokensAllTokensSection]
})
export class DfdDesignTokensAllTokensTier2Colors {
  private readonly tokenService = inject(TokensService);

  readonly sections = [
    {
      title: 'Primary',
      description:
        'The "primary" color in a design system establishes visual consistency across platforms. It highlights important elements such as text, icon, components and more.',
      tokens: computed(() => Object.entries(this.tokenService.getTier2ColorTokensGrouped('primary')()))
    },
    {
      title: 'Danger',
      description:
        'The "danger" color is used to indicate critical actions, such as delete buttons or error messages. It helps users quickly identify and respond to urgent or negative situations.',
      tokens: computed(() => Object.entries(this.tokenService.getTier2ColorTokensGrouped('danger')()))
    },
    {
      title: 'Warning',
      description:
        'This color is used to draw attention to cautionary messages or actions that require careful consideration. It is often associated with colors like orange to ensure high visibility and urgency.',
      tokens: computed(() => Object.entries(this.tokenService.getTier2ColorTokensGrouped('warning')()))
    },
    {
      title: 'Success',
      description:
        'This color is used to indicate positive outcomes or successful actions, such as completed tasks or confirmation messages. It is often associated with colors like green to convey a sense of achievement and positivity.',
      tokens: computed(() => Object.entries(this.tokenService.getTier2ColorTokensGrouped('success')()))
    },
    {
      title: 'Informative',
      description:
        'Used to convey information or status updates, such as notifications or informational messages. It ensures clarity and visibility without implying urgency or danger.',
      tokens: computed(() => Object.entries(this.tokenService.getTier2ColorTokensGrouped('informative')()))
    },
    {
      title: 'Neutral',
      description:
        'The color "neutral" is used for element and text to create a balanced and unobtrusive visual foundation. They ensure readability and complement other colors without drawing attention.',
      tokens: computed(() => Object.entries(this.tokenService.getTier2ColorTokensGrouped('neutral')()))
    },
    {
      title: 'Tip',
      description:
        'The color "tip" is made to highlight helpful hints or suggestions, ensuring they stand out to guide users effectively.',
      tokens: computed(() => Object.entries(this.tokenService.getTier2ColorTokensGrouped('tip')()))
    },
    {
      title: 'Chromatic 1',
      description: 'Additional color',
      tokens: computed(() => Object.entries(this.tokenService.getTier2ColorTokensGrouped('chromatic1')()))
    },
    {
      title: 'Chromatic 2',
      description: 'Additional color',
      tokens: computed(() => Object.entries(this.tokenService.getTier2ColorTokensGrouped('chromatic2')()))
    },
    {
      title: 'Disabled',
      description:
        'The "disabled" color is used to indicate elements that are not interactive or available, such as inactive buttons or fields.',
      tokens: computed(() => Object.entries(this.tokenService.getTier2ColorTokensGrouped('disabled')()))
    },
    {
      title: 'Other',
      description: '',
      tokens: computed(() =>
        Object.entries({
          ...this.tokenService.getTier2ColorTokensGrouped('logo', ['logo'])(),
          ...this.tokenService.getTier2ColorTokensGrouped('backdrop', ['backdrop'])()
        })
      )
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
