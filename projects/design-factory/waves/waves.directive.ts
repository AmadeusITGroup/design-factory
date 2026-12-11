import { computed, Directive, input } from '@angular/core';
import { arrowRight, arrowUp, circleDiagonal, circleUp } from './waves';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const colors = ['sky', 'crimson', 'pumpkin', 'forest', 'canary', 'fuchsia', 'violet'] as const;
type Color = (typeof colors)[number];
type Tonality = 'dark' | 'vivid' | 'light';
export type AcceptedColor = `${Tonality}-${Color}`;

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

@Directive({
  selector: '[dfWavesOfProgress]',
  exportAs: 'dfWavesOfProgress',
  host: {
    '[style.--df-waves-bg-color]': 'bgColor()',
    '[style.--df-waves-line-color]': 'lineColor()',
    '[style.--df-waves-mask-img]': 'maskImage()',
    class: 'df-waves-of-progress'
  }
})
export class DfWavesOfProgressDirective {
  /**
   * The type of waves to display
   */
  readonly dfWavesOfProgress = input.required<'circleDiagonal' | 'circleUp' | 'arrowRight' | 'arrowUp'>();
  /**
   * The color of the waves. It can be one of the predefined brand colors or a custom color.
   * @example
   * 'dark-sky', 'vivid-crimson', 'light-forest', ['#000835', '#3A8BFF']
   */
  readonly color = input<AcceptedColor | [string, string]>('dark-sky');

  readonly maskImage = computed(
    () => `url('data:image/svg+xml;utf8,${encodeURIComponent(this.getWavesAsString(this.dfWavesOfProgress()))}')`
  );
  readonly bgColor = computed(() => {
    let bgColor: string;
    if (Array.isArray(this.color())) {
      [bgColor] = this.color();
    } else {
      [bgColor] = colorsMap[this.color() as AcceptedColor];
    }
    return bgColor;
  });
  readonly lineColor = computed(() => {
    let lineColor: string;
    if (Array.isArray(this.color())) {
      [, lineColor] = this.color();
    } else {
      [, lineColor] = colorsMap[this.color() as AcceptedColor];
    }
    return lineColor;
  });

  private getWavesAsString(waves: 'circleDiagonal' | 'circleUp' | 'arrowRight' | 'arrowUp'): string {
    switch (waves) {
      case 'circleDiagonal':
        return circleDiagonal;
      case 'circleUp':
        return circleUp;
      case 'arrowRight':
        return arrowRight;
      case 'arrowUp':
        return arrowUp;
      default:
        return arrowRight;
    }
  }
}
