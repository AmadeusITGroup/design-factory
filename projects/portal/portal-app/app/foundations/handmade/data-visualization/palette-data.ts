// Curated values and stop orders from the React app's src/data/datavizColors.ts.
import {
  sequentialSky,
  sequentialViolet,
  sequentialFuchsia,
  sequentialCrimson,
  sequentialForest,
  sequentialPumpkin,
  sequentialCanary,
  sequentialTeal,
  sequentialCloud,
  divergingForestCrimson,
  divergingSkyCrimson,
  divergingVioletCanary,
  divergingSkyNeutral,
  divergingVioletNeutral,
  divergingFuchsiaNeutral,
  sky,
  violet,
  fuchsia,
  crimson,
  forest,
  pumpkin,
  canary,
  cloud,
  teal,
  lavender
} from './dataviz-colors';
export const scales = {
  sky: Object.values(sky),
  violet: Object.values(violet),
  fuchsia: Object.values(fuchsia),
  crimson: Object.values(crimson),
  forest: Object.values(forest),
  pumpkin: Object.values(pumpkin),
  canary: Object.values(canary),
  cloud: Object.values(cloud),
  teal: Object.values(teal),
  lavender: Object.values(lavender)
} as const;

export const sequential = [
  { name: 'Sky', purpose: 'General intensity and occupancy', colors: sequentialSky },
  { name: 'Violet', purpose: 'Secondary measures and density', colors: sequentialViolet },
  { name: 'Fuchsia', purpose: 'Distinct campaign or segment intensity', colors: sequentialFuchsia },
  { name: 'Crimson', purpose: 'Risk or loss severity', colors: sequentialCrimson },
  { name: 'Forest', purpose: 'Progress and positive performance', colors: sequentialForest },
  { name: 'Pumpkin', purpose: 'Warning thresholds and demand pressure', colors: sequentialPumpkin },
  { name: 'Canary', purpose: 'Attention levels on dark surfaces', colors: sequentialCanary },
  { name: 'Teal', purpose: 'Additional measure when Sky is in use', colors: sequentialTeal },
  { name: 'Cloud', purpose: 'Muted context and background density', colors: sequentialCloud }
] as const;

const scaleFamilies = [
  { name: 'Neutral / Disabled', colors: scales.cloud, token: 'neutral', start: 0 },
  { name: 'Primary / Sky', colors: scales.sky, token: 'primary', start: 10 },
  { name: 'Danger / Negative', colors: scales.crimson, token: 'danger', start: 10 },
  { name: 'Warning', colors: scales.pumpkin, token: 'warning', start: 10 },
  { name: 'Success / Positive', colors: scales.forest, token: 'success', start: 10 },
  { name: 'Info (no DataViz alias)', colors: scales.sky, token: 'info', start: 10 },
  { name: 'Tip / Violet', colors: scales.violet, token: 'tip', start: 10 },
  { name: 'Accent (no DataViz alias)', colors: scales.violet, token: 'accent', start: 10 },
  { name: 'Chromatic1 / Attention', colors: scales.canary, token: 'chromatic1', start: 10 },
  { name: 'Chromatic2 / Fuchsia', colors: scales.fuchsia, token: 'chromatic2', start: 10 },
  { name: 'Teal', colors: scales.teal, token: null, start: 20 },
  { name: 'Lavender', colors: scales.lavender, token: null, start: 20 }
] as const;

function datavizToken(family: string | null, step: number): string | null {
  const fullRamps: Record<string, string> = {
    neutral: 'diverging-disabled',
    primary: 'diverging-sky',
    danger: 'diverging-negative',
    warning: 'diverging-warning',
    success: 'diverging-positive',
    tip: 'diverging-violet'
  };
  const familyAlias = family ? fullRamps[family] : null;
  if (familyAlias) return `--df-color-dataVisualization-${familyAlias}-${step}`;

  if (family === 'chromatic1') {
    if ([30, 60, 80].includes(step)) return `--df-color-dataVisualization-semantic-attention-${step}`;
    if (step <= 100) return `--df-color-dataVisualization-diverging-neutral-${step}`;
  }
  if (family === 'chromatic2') {
    if (step === 30) return '--df-color-dataVisualization-categorical-default-fuchsia';
    if (step === 40) return '--df-color-dataVisualization-categorical-alt-secondary';
    if (step === 70) return '--df-color-dataVisualization-categorical-default-secondary';
  }
  return null;
}

export const fullScales = scaleFamilies.map(({ name, colors, token, start }) => ({
  name,
  tokenFamily: token,
  steps: colors.map((hex, index) => {
    const step = start + index * 10;
    const dataviz = datavizToken(token, step);
    return {
      step,
      hex,
      token: dataviz,
      differs:
        !!dataviz &&
        (((token === 'primary' || token === 'info') && step === 30) || (token === 'chromatic2' && step === 20))
    };
  })
}));

const positiveLabels = [
  'Strong +',
  'Mod +',
  'Slight +',
  'Light +',
  'V. light +',
  'Neutral',
  'V. light -',
  'Light -',
  'Slight -',
  'Mod -',
  'Strong -'
];
const temperatureLabels = [
  'Coldest',
  'V. cold',
  'Cold',
  'Cool',
  'Slight cool',
  'Neutral',
  'Slight warm',
  'Warm',
  'V. warm',
  'Hot',
  'Hottest'
];
const accentLabels = [
  'Strong accent',
  'Mod accent',
  'Accent',
  'Light accent',
  'V. light accent',
  'Transition',
  'Light neutral',
  'Neutral',
  'Mod neutral',
  'Strong neutral',
  'V. strong'
];

export const diverging = [
  {
    name: 'Forest / Crimson',
    encoding: 'deviation',
    purpose: 'Positive and negative',
    start: 'Positive',
    midpoint: 'Neutral / 0',
    end: 'Negative',
    labels: positiveLabels,
    colors: divergingForestCrimson
  },
  {
    name: 'Sky / Crimson',
    encoding: 'deviation',
    purpose: 'Above and below target',
    start: 'Above target',
    midpoint: 'Neutral / target',
    end: 'Below target',
    labels: positiveLabels,
    colors: divergingSkyCrimson
  },
  {
    name: 'Violet / Canary',
    encoding: 'deviation',
    purpose: 'Cold and hot',
    start: 'Cold',
    midpoint: 'Neutral',
    end: 'Hot',
    labels: temperatureLabels,
    colors: divergingVioletCanary
  },
  {
    name: 'Sky / Neutral',
    encoding: 'focus-context',
    purpose: 'Brand emphasis and context',
    start: 'Emphasis',
    midpoint: 'Transition',
    end: 'Context',
    labels: accentLabels,
    colors: divergingSkyNeutral
  },
  {
    name: 'Violet / Neutral',
    encoding: 'focus-context',
    purpose: 'Secondary emphasis and context',
    start: 'Emphasis',
    midpoint: 'Transition',
    end: 'Context',
    labels: accentLabels,
    colors: divergingVioletNeutral
  },
  {
    name: 'Fuchsia / Neutral',
    encoding: 'focus-context',
    purpose: 'Distinct emphasis and context',
    start: 'Emphasis',
    midpoint: 'Transition',
    end: 'Context',
    labels: accentLabels,
    colors: divergingFuchsiaNeutral
  }
] as const;

const sequentialRoles: Record<string, string> = {
  Sky: 'main',
  Violet: 'alt',
  Fuchsia: 'fuchsia',
  Crimson: 'negative',
  Forest: 'positive',
  Pumpkin: 'warning',
  Canary: 'neutral',
  Teal: 'teal',
  Cloud: 'muted'
};

function scaleStep(name: string, hex: string): number {
  const colors = scales[name.toLowerCase() as keyof typeof scales];
  const index = colors.findIndex((color) => color.toUpperCase() === hex.toUpperCase());
  const first = name === 'Cloud' ? 0 : name === 'Teal' ? 20 : 10;
  if (index < 0) throw new Error(`Color ${hex} is not part of ${name}`);
  return first + index * 10;
}

export function sequentialToken(name: string, hex: string): string {
  const step = scaleStep(name, hex);
  const supplied = name !== 'Fuchsia' && name !== 'Teal';
  const prefix = supplied ? '--df-color-dataVisualization-' : '--app-color-dataVisualization-';
  return `${prefix}sequential-${sequentialRoles[name]}-${step}`;
}

export function divergingToken(paletteName: string, position: number, hex: string): string {
  if (position === 5 || (position > 5 && paletteName.endsWith('Neutral'))) {
    return `--df-color-dataVisualization-diverging-disabled-${scaleStep('Cloud', hex)}`;
  }
  const colorName = paletteName.split(' / ')[position < 5 ? 0 : 1];
  if (colorName === 'Fuchsia') return `--app-color-dataVisualization-diverging-fuchsia-${scaleStep('Fuchsia', hex)}`;
  if (colorName === 'Forest') return `--df-color-dataVisualization-diverging-positive-${scaleStep('Forest', hex)}`;
  if (colorName === 'Violet') return `--df-color-dataVisualization-diverging-violet-${scaleStep('Violet', hex)}`;
  if (colorName === 'Sky') {
    const step = scaleStep('Sky', hex);
    return `--df-color-dataVisualization-diverging-sky-${step}`;
  }
  if (colorName === 'Crimson') {
    if (hex === pumpkin[20] || hex === pumpkin[40])
      return `--df-color-dataVisualization-diverging-warning-${scaleStep('Pumpkin', hex)}`;
    return `--df-color-dataVisualization-diverging-negative-${scaleStep('Crimson', hex)}`;
  }
  if (colorName === 'Canary') {
    if (Object.values(pumpkin).includes(hex as (typeof pumpkin)[keyof typeof pumpkin]))
      return `--df-color-dataVisualization-diverging-warning-${scaleStep('Pumpkin', hex)}`;
    const step = scaleStep('Canary', hex);
    return `--df-color-dataVisualization-diverging-neutral-${step}`;
  }
  throw new Error(`No diverging role for ${paletteName}`);
}
