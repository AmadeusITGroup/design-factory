import { Injectable, computed, inject, signal } from '@angular/core';
import { DfThemeService } from '@design-factory/angular/theme';
import { TokensService } from '@design-factory/df-portal-common/services/tokens';
import { ToastService } from '@design-factory/df-portal-common/services/toast';
import { categorical15WithNeutralMeta, getRecommendedPalettes15 } from './dataviz-colors';
import { diverging, divergingToken, sequential, sequentialToken } from './palette-data';
import {
  apcaCategoricalUsageChart,
  categoricalChart,
  categoricalMarkerPaths,
  categoricalLineDashes,
  divergingBubble,
  divergingHeatmap,
  sequentialBubble,
  sequentialHeatmap,
  type CategoricalChartType
} from './chart-options';
import { apcaLc, chartOutlineColor, textColorFor } from './color-utils';
import {
  CHART_MITIGATIONS,
  MITIGATION_LABELS,
  chartFindings,
  validatePalette,
  type ChartMitigations,
  type MitigationId
} from './palette-validation';

type ColorReference = { hex: string; token: string | null };
type ShadePair = [number | null, number | null];
type ThemeMode = 'light' | 'dark';

const categoricalTokenPaletteSlots = [
  {
    slot: 'primary',
    defaultToken: '--df-color-dataVisualization-categorical-default-primary',
    altToken: '--df-color-dataVisualization-categorical-alt-primary'
  },
  {
    slot: 'secondary',
    defaultToken: '--df-color-dataVisualization-categorical-default-secondary',
    altToken: '--df-color-dataVisualization-categorical-alt-secondary'
  },
  {
    slot: 'crimson',
    defaultToken: '--df-color-dataVisualization-categorical-default-crimson',
    altToken: '--df-color-dataVisualization-categorical-alt-crimson'
  },
  {
    slot: 'sky',
    defaultToken: '--df-color-dataVisualization-categorical-default-sky',
    altToken: '--df-color-dataVisualization-categorical-alt-sky'
  },
  {
    slot: 'fuchsia',
    defaultToken: '--df-color-dataVisualization-categorical-default-fuchsia',
    altToken: '--df-color-dataVisualization-categorical-alt-fuchsia'
  },
  {
    slot: 'tip',
    defaultToken: '--df-color-dataVisualization-categorical-default-tip',
    altToken: '--df-color-dataVisualization-categorical-alt-tip'
  }
] as const;

const additionalCategoricalTokenSpecs = [
  { name: 'Forest 80', path: 'categorical.forest.80', token: '--df-color-dataVisualization-categorical-forest-80' },
  { name: 'Pumpkin 30', path: 'categorical.pumpkin.30', token: '--df-color-dataVisualization-categorical-pumpkin-30' },
  { name: 'Pumpkin 60', path: 'categorical.pumpkin.60', token: '--df-color-dataVisualization-categorical-pumpkin-60' },
  { name: 'Canary 60', path: 'categorical.canary.60', token: '--df-color-dataVisualization-categorical-canary-60' },
  { name: 'Crimson 80', path: 'categorical.crimson.80', token: '--df-color-dataVisualization-categorical-crimson-80' },
  { name: 'Sky 90', path: 'categorical.sky.90', token: '--df-color-dataVisualization-categorical-sky-90' },
  { name: 'Teal 50', path: 'categorical.teal.50', token: '--df-color-dataVisualization-categorical-teal-50' },
  { name: 'Teal 70', path: 'categorical.teal.70', token: '--df-color-dataVisualization-categorical-teal-70' },
  {
    name: 'Lavender 40',
    path: 'categorical.lavender.40',
    token: '--df-color-dataVisualization-categorical-lavender-40'
  },
  {
    name: 'Lavender 60',
    path: 'categorical.lavender.60',
    token: '--df-color-dataVisualization-categorical-lavender-60'
  }
] as const;

function paletteLabel(name: string, steps: ColorReference[]): string {
  const identities = [
    ...new Set(
      steps
        .map(({ token }) => token?.match(/--df-color-dataVisualization-(?:sequential|diverging)-(.+?)-\d+$/)?.[1])
        .filter((identity): identity is string => !!identity && identity !== 'disabled')
    )
  ];
  return identities.length ? identities.join(' / ') : name;
}

const foundationFamilies: Record<string, string> = {
  sky: 'primary',
  cloud: 'neutral',
  crimson: 'danger',
  violet: 'tip',
  fuchsia: 'chromatic2',
  forest: 'success',
  pumpkin: 'warning',
  canary: 'chromatic1',
  teal: 'teal',
  lavender: 'lavender'
};

const categoricalSteps: Record<string, ShadePair> = {
  'Sky 60': [60, 40],
  'Crimson 30': [30, 50],
  'Violet 60': [60, 40],
  'Fuchsia 60': [60, 40],
  'Forest 80': [80, 20],
  'Pumpkin 30': [30, 60],
  'Pumpkin 60': [60, 40],
  'Teal 50': [50, 50],
  'Teal 70': [70, 30],
  'Lavender 40': [40, 40],
  'Lavender 60': [60, 20],
  'Sky 30': [30, 50],
  'Canary 60': [60, 40],
  'Crimson 80': [80, 20],
  'Sky 90': [90, 10],
  'Cloud 50': [50, 50],
  'Violet 30': [30, 30],
  'Cloud (neutral)': [40, 60]
};

const categoricalDataVisualizationTokens: Record<string, string> = {
  'Sky 60': '--df-color-dataVisualization-categorical-default-sky',
  'Crimson 30': '--df-color-dataVisualization-categorical-default-crimson',
  'Violet 60': '--df-color-dataVisualization-categorical-default-tip',
  'Fuchsia 60': '--df-color-dataVisualization-categorical-default-fuchsia',
  'Forest 80': '--df-color-dataVisualization-categorical-forest-80',
  'Pumpkin 30': '--df-color-dataVisualization-categorical-pumpkin-30',
  'Pumpkin 60': '--df-color-dataVisualization-categorical-pumpkin-60',
  'Canary 60': '--df-color-dataVisualization-categorical-canary-60',
  'Crimson 80': '--df-color-dataVisualization-categorical-crimson-80',
  'Sky 90': '--df-color-dataVisualization-categorical-sky-90',
  'Teal 50': '--df-color-dataVisualization-categorical-teal-50',
  'Teal 70': '--df-color-dataVisualization-categorical-teal-70',
  'Lavender 40': '--df-color-dataVisualization-categorical-lavender-40',
  'Lavender 60': '--df-color-dataVisualization-categorical-lavender-60',
  'Sky 30': '--df-color-dataVisualization-categorical-alt-sky',
  'Violet 30': '--df-color-dataVisualization-categorical-alt-tip',
  'Cloud (neutral)': '--df-color-dataVisualization-categorical-neutral-60'
};

function figmaTokenFor(cssVariable: string): string {
  return `df/color/dataVisualization/${cssVariable.replace('--df-color-dataVisualization-', '').replaceAll('-', '/')}`;
}

@Injectable()
export class PaletteWorkbenchService {
  private readonly tokens = inject(TokensService);
  private readonly portalTheme = inject(DfThemeService);
  private readonly toastService = inject(ToastService);

  readonly chartTypes: CategoricalChartType[] = ['bar', 'line', 'pie', 'area', 'scatter'];
  readonly countOptions = [2, 3, 4, 5, 6];
  readonly chartType = signal<CategoricalChartType>('bar');
  readonly addMarkers = signal(false);
  readonly markerPaths = categoricalMarkerPaths;
  readonly lineDashes = categoricalLineDashes.map((dash) => dash.join(' '));
  readonly scatterOutlines = signal(false);
  readonly scatterShapes = signal(false);
  readonly lineStyles = signal(false);
  readonly lineHalos = signal(false);
  readonly directLabels = signal(false);
  readonly outlines = signal(false);
  readonly count = signal(3);
  readonly addNeutral = signal(false);
  readonly custom = signal<number[]>([]);
  readonly reorderAnnouncement = signal('');
  readonly selectedPreset = signal(0);
  readonly sequentialIndex = signal(0);
  readonly divergingIndex = signal(0);
  readonly dark = computed(() => this.portalTheme.applied() === 'dark');
  readonly textColorFor = textColorFor;
  readonly chartStyle = computed(() => ({
    text: this.foundation('cloud', this.dark() ? 30 : 90).hex,
    line: this.foundation('cloud', this.dark() ? 80 : 40).hex,
    background: this.foundation('cloud', this.dark() ? 100 : 0).hex
  }));

  readonly categorical = computed(() =>
    categorical15WithNeutralMeta.map((color) => {
      const family = color.name.split(' ')[0].toLowerCase();
      const steps = categoricalSteps[color.name];
      const familyName = color.name.replace(/(?: \d+| \(neutral\))$/, '');
      const light = steps?.[0] == null ? { hex: color.lightHex, token: null } : this.foundation(family, steps[0]);
      const dark = steps?.[1] == null ? { hex: color.darkHex, token: null } : this.foundation(family, steps[1]);
      const dataVisualizationToken = categoricalDataVisualizationTokens[color.name] ?? null;
      const active = this.dark() ? dark : light;
      const lcLight = apcaLc(light.hex, this.foundation('cloud', 0).hex);
      const lcDark = apcaLc(dark.hex, this.foundation('cloud', 100).hex);
      const worst = Math.min(lcLight, lcDark);
      return {
        name: color.name,
        lightName: steps?.[0] == null ? color.name : `${familyName} ${steps[0]}`,
        darkName: steps?.[1] == null ? color.name : `${familyName} ${steps[1]}`,
        light: light.hex,
        dark: dark.hex,
        dataVisualizationToken,
        figmaToken: dataVisualizationToken ? figmaTokenFor(dataVisualizationToken) : null,
        hex: active.hex,
        token: active.token,
        lightToken: light.token,
        darkToken: dark.token,
        lcLight,
        lcDark,
        worst,
        usage:
          worst >= 45
            ? 'Chart marks'
            : worst >= 30
              ? 'Avoid thin lines and small dots'
              : worst >= 15
                ? 'Large filled shapes only'
                : 'Add labels or another cue'
      };
    })
  );
  readonly categoricalTokenPalettes = computed(() =>
    categoricalTokenPaletteSlots.map(({ slot, defaultToken, altToken }) => ({
      slot,
      default: this.categoricalTokenPaletteEntry(defaultToken),
      alt: this.categoricalTokenPaletteEntry(altToken)
    }))
  );
  readonly additionalCategoricalTokens = computed(() =>
    additionalCategoricalTokenSpecs.map(({ name, path, token }) => ({
      name,
      path,
      token,
      figmaToken: figmaTokenFor(token),
      light: this.dataVisualizationHex(token, 'light'),
      dark: this.dataVisualizationHex(token, 'dark')
    }))
  );
  readonly presets = computed(() =>
    getRecommendedPalettes15(this.count()).map((preset) => {
      const indices = this.addNeutral() ? [...preset.indices, this.categorical().length - 1] : preset.indices;
      const comparison = preset.label.startsWith('Core Secondary');
      const colors = this.categorical().map((color) => {
        const token = color.dataVisualizationToken;
        if (!comparison || !token?.includes('-categorical-alt-')) return color;
        const light = this.dataVisualizationHex(token, 'light');
        const dark = this.dataVisualizationHex(token, 'dark');
        return { ...color, light, dark, hex: this.dark() ? dark : light, token };
      });
      return { ...preset, indices, colors };
    })
  );
  readonly presetIndices = computed(() => this.presets()[this.selectedPreset()]?.indices ?? this.presets()[0].indices);
  readonly presetColors = computed(() => this.presets()[this.selectedPreset()]?.colors ?? this.presets()[0].colors);
  readonly presetValues = computed(() => this.cssPaletteValues(this.presetIndices(), this.presetColors()));
  readonly presetPreview = computed(() =>
    this.presetIndices().map((index) => {
      const color = this.presetColors()[index];
      const copyValue = color.token?.includes('-categorical-alt-') ? color.token : (color.lightToken ?? color.light);
      return { ...color, copyValue };
    })
  );
  readonly presetPreviewValues = computed(() => this.presetPreview().map((color) => color.copyValue));
  readonly customColors = computed(() => this.custom().map((index) => this.categorical()[index].hex));
  readonly customValues = computed(() =>
    this.custom().map((index) => {
      const color = this.categorical()[index];
      return color.dataVisualizationToken ?? color.hex;
    })
  );
  readonly validation = computed(() =>
    this.custom().length ? validatePalette(this.customColors(), this.chartStyle().background, this.chartType()) : null
  );
  readonly mitigations = computed<ChartMitigations>(() => ({
    markers: this.addMarkers(),
    shapes: this.scatterShapes(),
    'line-styles': this.lineStyles(),
    'line-halos': this.lineHalos(),
    outlines: this.chartType() === 'scatter' ? this.scatterOutlines() : this.outlines(),
    labels: this.directLabels()
  }));
  readonly mitigationOptions = computed(() =>
    CHART_MITIGATIONS[this.chartType()].map((id) => ({
      id,
      label: MITIGATION_LABELS[id],
      applied: this.mitigations()[id]
    }))
  );
  readonly mitigationLabels = MITIGATION_LABELS;

  setMitigation(id: MitigationId, enabled: boolean): void {
    switch (id) {
      case 'markers':
        this.addMarkers.set(enabled);
        break;
      case 'shapes':
        this.scatterShapes.set(enabled);
        break;
      case 'line-styles':
        this.lineStyles.set(enabled);
        break;
      case 'line-halos':
        this.lineHalos.set(enabled);
        break;
      case 'outlines':
        if (this.chartType() === 'scatter') this.scatterOutlines.set(enabled);
        else this.outlines.set(enabled);
        break;
      case 'labels':
        this.directLabels.set(enabled);
        break;
    }
  }

  outlineColor(color: string): string {
    return chartOutlineColor(color, this.chartStyle());
  }

  readonly chartGuidance = computed(() => {
    if (!this.custom().length) return null;
    const colors = this.custom().map((index) => this.categorical()[index]);
    const { background, text } = this.chartStyle();
    const findings = chartFindings(colors, background, text, this.chartType(), this.mitigations());
    const labels = {
      bar: 'Bar charts',
      pie: 'Pie charts',
      area: 'Area charts',
      line: 'Line charts',
      scatter: 'Scatter points'
    };
    return {
      charts: (['bar', 'pie', 'area', 'line', 'scatter'] as const).map((type) => ({
        label: labels[type],
        recommended: chartFindings(colors, background, text, type).length === 0
      })),
      findings,
      pending: findings.some((finding) => finding.status === 'needs-attention')
    };
  });
  readonly presetChart = computed(() =>
    categoricalChart(this.presetIndices(), this.presetColors(), this.chartType(), false)
  );
  readonly apcaUsageChart = computed(() => apcaCategoricalUsageChart(this.categorical(), this.chartStyle()));
  readonly customChart = computed(() =>
    categoricalChart(
      this.custom(),
      this.categorical(),
      this.chartType(),
      this.dark(),
      this.chartStyle(),
      this.addMarkers(),
      {
        directLabels: this.directLabels(),
        scatterShapes: this.scatterShapes(),
        lineStyles: this.lineStyles(),
        lineHalos: this.lineHalos(),
        outlines:
          this.chartType() === 'scatter' ? this.scatterOutlines() : this.outlines() && this.chartType() !== 'line'
      }
    )
  );
  readonly sequential = computed(() =>
    sequential.map((palette) => {
      const steps = this.scalePalette(palette.colors, (hex) => sequentialToken(palette.name, hex));
      return { ...palette, label: paletteLabel(palette.name, steps), steps };
    })
  );
  readonly diverging = computed(() =>
    diverging
      .filter((palette) => palette.encoding === 'deviation')
      .map((palette) => {
        const steps = this.scalePalette(palette.colors, (hex, position) => divergingToken(palette.name, position, hex));
        return { ...palette, label: paletteLabel(palette.name, steps), steps };
      })
  );
  readonly activeSequential = computed(() => this.sequential()[this.sequentialIndex()]);
  readonly activeDiverging = computed(() => this.diverging()[this.divergingIndex()]);
  readonly sequentialHeatmap = computed(() =>
    sequentialHeatmap(
      this.activeSequential().steps.map((step) => step.hex),
      this.dark(),
      this.chartStyle()
    )
  );
  readonly sequentialBubble = computed(() =>
    sequentialBubble(
      this.activeSequential().steps.map((step) => step.hex),
      this.dark(),
      this.chartStyle()
    )
  );
  readonly divergingHeatmap = computed(() =>
    divergingHeatmap(
      this.dark(),
      this.activeDiverging().steps.map((step) => step.hex),
      this.chartStyle()
    )
  );
  readonly divergingBubble = computed(() =>
    divergingBubble(
      this.dark(),
      this.activeDiverging().steps.map((step) => step.hex),
      this.chartStyle()
    )
  );

  changeCount(count: number): void {
    this.count.set(count);
    this.selectedPreset.set(0);
  }

  toggleColor(index: number): void {
    if (index < 0 || index >= this.categorical().length) return;
    this.custom.update((selected) =>
      selected.includes(index)
        ? selected.filter((item) => item !== index)
        : selected.length < 6
          ? [...selected, index]
          : selected
    );
  }

  moveColor(position: number, direction: -1 | 1): boolean {
    const selected = this.custom();
    const target = position + direction;
    if (position < 0 || position >= selected.length || target < 0 || target >= selected.length) return false;
    const reordered = [...selected];
    [reordered[position], reordered[target]] = [reordered[target], reordered[position]];
    this.custom.set(reordered);
    this.reorderAnnouncement.set(
      `${this.categorical()[selected[position]].name} moved to position ${target + 1} of ${selected.length}`
    );
    return true;
  }

  async copy(value: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      this.toastService.addToast('Could not copy the color value', 'danger');
      return;
    }
    this.toastService.addToast(`Copied ${value}`, 'success');
  }

  private cssPaletteValues(indices: number[], colors = this.categorical()): string[] {
    return indices.map((index) => {
      const color = colors[index];
      return color.token ?? color.hex;
    });
  }

  private scalePalette(
    colors: readonly string[],
    tokenForColor: (hex: string, index: number) => string
  ): ColorReference[] {
    const tokens = colors.map((hex, index) => tokenForColor(hex, index));
    const steps = colors.map((hex, index) => this.scaleColor(tokens[index], hex));
    if (!this.dark()) return steps;

    return steps.map((step, index) => {
      if (!tokens[index].startsWith('--app-')) return step;
      let previous = -1;
      let next = -1;
      for (let position = index - 1; position >= 0; position--) {
        if (tokens[position].startsWith('--df-')) {
          previous = position;
          break;
        }
      }
      for (let position = index + 1; position < tokens.length; position++) {
        if (tokens[position].startsWith('--df-')) {
          next = position;
          break;
        }
      }
      if (previous < 0 || next < 0) {
        const anchors = tokens.flatMap((token, position) => (token.startsWith('--df-') ? [position] : []));
        if (anchors.length < 2) return step;
        if (previous < 0) {
          previous = anchors[0];
          next = anchors[1];
        } else {
          previous = anchors[anchors.length - 2];
          next = anchors[anchors.length - 1];
        }
      }

      const amount = (index - previous) / (next - previous);
      return { ...step, hex: this.interpolateColor(steps[previous].hex, steps[next].hex, amount) };
    });
  }

  private interpolateColor(start: string, end: string, amount: number): string {
    const startChannels = [1, 3, 5].map((index) => parseInt(start.slice(index, index + 2), 16));
    const endChannels = [1, 3, 5].map((index) => parseInt(end.slice(index, index + 2), 16));
    return `#${startChannels
      .map((channel, index) =>
        Math.max(0, Math.min(255, Math.round(channel + (endChannels[index] - channel) * amount)))
      )
      .map((channel) => channel.toString(16).padStart(2, '0'))
      .join('')}`.toUpperCase();
  }

  private foundation(family: string, step: number): ColorReference {
    const path = `df/colorPalette/${family}/${step}`;
    const hex = this.tokens.getTokenValue(path, 0)().$value;
    if (!hex) throw new Error(`Missing DF palette token: ${path}`);
    return { hex: hex.toUpperCase(), token: `--df-theme-${foundationFamilies[family]}-${step}` };
  }

  private categoricalTokenPaletteEntry(token: string) {
    return {
      token,
      figmaToken: figmaTokenFor(token),
      light: this.dataVisualizationHex(token, 'light'),
      dark: this.dataVisualizationHex(token, 'dark')
    };
  }

  private dataVisualizationHex(token: string, theme: ThemeMode): string {
    const path = figmaTokenFor(token);
    const hex = this.tokens.getTokenValueForTheme(path, theme).$value;
    if (!hex) throw new Error(`Missing DF data visualization token: ${path}`);
    return hex.toUpperCase();
  }

  private scaleColor(token: string, fallback: string): ColorReference {
    if (!token.startsWith('--df-')) return { hex: fallback, token: null };
    const path = token.slice(2).replaceAll('-', '/');
    const hex = this.tokens.getTokenValue(path, 2)().$value;
    if (!hex) throw new Error(`Missing DF data visualization token: ${path}`);
    return { hex: hex.toUpperCase(), token };
  }
}
