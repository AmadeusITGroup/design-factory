import { Component } from '@angular/core';

import { AcceptedColor, DfWavesOfProgressDirective } from '@design-factory/design-factory/waves';

const colorsMap: Record<AcceptedColor, [string, string]> = {
  'dark-sky': ['var(--df-color-wavesProgress-sky-dark-background)', 'var(--df-color-wavesProgress-sky-dark-border)'],
  'dark-crimson': [
    'var(--df-color-wavesProgress-crimson-dark-background)',
    'var(--df-color-wavesProgress-crimson-dark-border)'
  ],
  'dark-pumpkin': [
    'var(--df-color-wavesProgress-pumpkin-dark-background)',
    'var(--df-color-wavesProgress-pumpkin-dark-border)'
  ],
  'dark-forest': [
    'var(--df-color-wavesProgress-forest-dark-background)',
    'var(--df-color-wavesProgress-forest-dark-border)'
  ],
  'dark-canary': [
    'var(--df-color-wavesProgress-canary-dark-background)',
    'var(--df-color-wavesProgress-canary-dark-border)'
  ],
  'dark-fuchsia': [
    'var(--df-color-wavesProgress-fuchsia-dark-background)',
    'var(--df-color-wavesProgress-fuchsia-dark-border)'
  ],
  'dark-violet': [
    'var(--df-color-wavesProgress-violet-dark-background)',
    'var(--df-color-wavesProgress-violet-dark-border)'
  ],
  'vivid-sky': ['var(--df-color-wavesProgress-sky-vivid-background)', 'var(--df-color-wavesProgress-sky-vivid-border)'],
  'vivid-crimson': [
    'var(--df-color-wavesProgress-crimson-vivid-background)',
    'var(--df-color-wavesProgress-crimson-vivid-border)'
  ],
  'vivid-pumpkin': [
    'var(--df-color-wavesProgress-pumpkin-vivid-background)',
    'var(--df-color-wavesProgress-pumpkin-vivid-border)'
  ],
  'vivid-forest': [
    'var(--df-color-wavesProgress-forest-vivid-background)',
    'var(--df-color-wavesProgress-forest-vivid-border)'
  ],
  'vivid-canary': [
    'var(--df-color-wavesProgress-canary-vivid-background)',
    'var(--df-color-wavesProgress-canary-vivid-border)'
  ],
  'vivid-fuchsia': [
    'var(--df-color-wavesProgress-fuchsia-vivid-background)',
    'var(--df-color-wavesProgress-fuchsia-vivid-border)'
  ],
  'vivid-violet': [
    'var(--df-color-wavesProgress-violet-vivid-background)',
    'var(--df-color-wavesProgress-violet-vivid-border)'
  ],
  'light-sky': ['var(--df-color-wavesProgress-sky-light-background)', 'var(--df-color-wavesProgress-sky-light-border)'],
  'light-crimson': [
    'var(--df-color-wavesProgress-crimson-light-background)',
    'var(--df-color-wavesProgress-crimson-light-border)'
  ],
  'light-pumpkin': [
    'var(--df-color-wavesProgress-pumpkin-light-background)',
    'var(--df-color-wavesProgress-pumpkin-light-border)'
  ],
  'light-forest': [
    'var(--df-color-wavesProgress-forest-light-background)',
    'var(--df-color-wavesProgress-forest-light-border)'
  ],
  'light-canary': [
    'var(--df-color-wavesProgress-canary-light-background)',
    'var(--df-color-wavesProgress-canary-light-border)'
  ],
  'light-fuchsia': [
    'var(--df-color-wavesProgress-fuchsia-light-background)',
    'var(--df-color-wavesProgress-fuchsia-light-border)'
  ],
  'light-violet': [
    'var(--df-color-wavesProgress-violet-light-background)',
    'var(--df-color-wavesProgress-violet-light-border)'
  ]
};

@Component({
  selector: 'df-demo-waves-of-progress-deprecated-list',
  templateUrl: './list.html',
  imports: [DfWavesOfProgressDirective],
  styles: [
    `
      .color-value {
        color: var(--df-gray-600);
      }
    `
  ]
})
export class DfdWavesOfProgressDeprecatedList {
  readonly wavesOfProgress = ['circleDiagonal', 'circleUp', 'arrowRight', 'arrowUp'] as any;
  waveNameRegex = /(?=[A-Z])/g;
  wavesColorMapEntries: [AcceptedColor, [string, string]][] = Object.entries(colorsMap) as [
    AcceptedColor,
    [string, string]
  ][];
}
