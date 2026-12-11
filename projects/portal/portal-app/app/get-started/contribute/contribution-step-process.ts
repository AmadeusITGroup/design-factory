import { Component, input } from '@angular/core';

@Component({
  selector: 'df-demo-contribution-step',
  template: `
    <div class="top-line">
      <span class="line"></span>
      <span class="circle text-alt-body">{{ number() }}</span>
      <span class="line"></span>
    </div>
    <h3>{{ title() }}</h3>
    <p class="lh-sm mb-0"><ng-content /></p>
  `,
  styles: `
    :host {
      display: block;
      background: var(--df-color-primary-subtle-background);
      padding: var(--df-spacing-6);
      border-radius: var(--df-borderRadius-main-large);
      text-align: left;
    }
    .top-line {
      display: flex;
      align-items: center;
      margin-bottom: var(--df-spacing-5);
    }
    .line {
      flex: 1;
      height: 4px;
      background-color: var(--df-color-primary-main-active-background);
    }
    .circle {
      width: 40px;
      height: 40px;
      background: var(--df-color-primary-main-active-background);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      margin: 0 10px;
    }
  `
})
export class DfContributionStepComponent {
  readonly number = input<number>();
  readonly title = input<string>();
}
