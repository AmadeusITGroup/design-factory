import { Component, computed, input } from '@angular/core';
import { DfIconButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-md-icon-button',
  imports: [DfIconButton],
  template: `
    @if (href(); as link) {
      <a
        dfIconButton
        variant="neutral"
        appearance="text"
        transparent
        [href]="link"
        [attr.aria-label]="ariaLabel()"
        [style.background-image]="backgroundImage()"
        target="_blank"
        rel="noopener noreferrer"
      ></a>
    } @else {
      <button
        dfIconButton
        variant="neutral"
        appearance="text"
        transparent
        [attr.aria-label]="ariaLabel()"
        [style.background-image]="backgroundImage()"
      ></button>
    }
  `,
  styles: `
    :is(a, button) {
      background-position: center;
      background-repeat: no-repeat;
      background-size: 1.25rem 1.25rem;
    }
  `
})
export class MdIconButton {
  readonly href = input<string>();
  readonly src = input.required<string>();
  readonly ariaLabel = input.required<string>({ alias: 'aria-label' });

  protected readonly backgroundImage = computed(() => `url(${JSON.stringify(this.src())})`);
}
