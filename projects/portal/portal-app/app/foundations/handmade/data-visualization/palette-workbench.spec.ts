import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DfThemeService } from '@design-factory/angular/theme';
import { TokensService } from '@design-factory/df-portal-common/services/tokens';
import { ToastService } from '@design-factory/df-portal-common/services/toast';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PaletteWorkbenchService } from './palette-workbench.service';
import { apcaLc, apcaTextColorFor, textColorFor } from './color-utils';
import {
  categoricalChart,
  divergingHeatmap,
  accessibleAlternativesRecommended,
  accessibleCategoryDistinguishabilityNotRecommended,
  accessibleCategoryDistinguishabilityRecommended,
  neutralOtherChart,
  semanticBarChart,
  semanticHighlightChart,
  semanticTrendChart
} from './chart-options';
import { categorical15Meta, fuchsia, semantic, semanticDark, sky, violet } from './dataviz-colors';
import { chartFindings, getSeverityStyle, validatePalette } from './palette-validation';
import { chartDataRows, PaletteChartComponent } from './palette-chart';
import { DfdTokenExampleComponent } from '../tokens/shared/token-example.component';
import { DatavizEncodingExampleComponent } from './encoding-example';

describe('Palette workbench', () => {
  const theme = signal<'light' | 'dark'>('light');
  let workbench: PaletteWorkbenchService;

  beforeEach(() => {
    theme.set('light');
    TestBed.configureTestingModule({
      providers: [
        PaletteWorkbenchService,
        TokensService,
        ToastService,
        { provide: DfThemeService, useValue: { applied: theme } }
      ]
    });
    workbench = TestBed.inject(PaletteWorkbenchService);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    TestBed.resetTestingModule();
  });

  it('uses DF palette tokens for categorical reference swatches', () => {
    expect(workbench.categorical()).toHaveLength(16);
    expect(workbench.categorical()[0]).toMatchObject({
      light: '#0C66E1',
      dark: '#61A2FF',
      token: '--df-theme-primary-60'
    });
    expect(workbench.categorical()[3].token).toBe('--df-theme-teal-50');
    expect(workbench.categorical()[5]).toMatchObject({ light: '#19571D', lightToken: '--df-theme-success-80' });
    expect(workbench.categorical()[6]).toMatchObject({ light: '#A78BFA', lightToken: '--df-theme-lavender-40' });
    expect(workbench.categorical()[9]).toMatchObject({ dark: '#5EEAD4', darkToken: '--df-theme-teal-30' });
    expect(workbench.categorical()[13]).toMatchObject({ light: '#861D17', lightToken: '--df-theme-danger-80' });
    expect(workbench.categorical()[14]).toMatchObject({ light: '#000835', lightToken: '--df-theme-primary-90' });
    expect(workbench.categorical()[10].light).toBe('#9FC7FF');
  });

  it('publishes a categorical token for every displayed reference color', () => {
    expect(workbench.categorical().map(({ name, dataVisualizationToken }) => [name, dataVisualizationToken])).toEqual([
      ['Sky 60', '--df-color-dataVisualization-categorical-default-sky'],
      ['Crimson 30', '--df-color-dataVisualization-categorical-default-crimson'],
      ['Violet 60', '--df-color-dataVisualization-categorical-default-tip'],
      ['Teal 50', '--df-color-dataVisualization-categorical-teal-50'],
      ['Fuchsia 60', '--df-color-dataVisualization-categorical-default-fuchsia'],
      ['Forest 80', '--df-color-dataVisualization-categorical-forest-80'],
      ['Lavender 40', '--df-color-dataVisualization-categorical-lavender-40'],
      ['Pumpkin 30', '--df-color-dataVisualization-categorical-pumpkin-30'],
      ['Pumpkin 60', '--df-color-dataVisualization-categorical-pumpkin-60'],
      ['Teal 70', '--df-color-dataVisualization-categorical-teal-70'],
      ['Sky 30', '--df-color-dataVisualization-categorical-alt-sky'],
      ['Canary 60', '--df-color-dataVisualization-categorical-canary-60'],
      ['Lavender 60', '--df-color-dataVisualization-categorical-lavender-60'],
      ['Crimson 80', '--df-color-dataVisualization-categorical-crimson-80'],
      ['Sky 90', '--df-color-dataVisualization-categorical-sky-90'],
      ['Cloud (neutral)', '--df-color-dataVisualization-categorical-neutral-60']
    ]);
  });

  it('resolves the default and alt categorical tokens for both themes', () => {
    const palettes = workbench.categoricalTokenPalettes();
    const tokens = TestBed.inject(TokensService);
    const expected = [
      ['primary', 'df/theme/primary/40', 'df/theme/primary/70', 'df/theme/primary/80', 'df/theme/primary/30'],
      [
        'secondary',
        'df/theme/chromatic2/70',
        'df/theme/chromatic2/40',
        'df/theme/chromatic2/40',
        'df/theme/chromatic2/70'
      ],
      ['crimson', 'df/theme/danger/30', 'df/theme/danger/80', 'df/theme/danger/70', 'df/theme/danger/40'],
      ['sky', 'df/theme/primary/70', 'df/theme/primary/40', 'df/theme/primary/30', 'df/theme/primary/80'],
      [
        'fuchsia',
        'df/theme/chromatic2/30',
        'df/theme/chromatic2/80',
        'df/theme/chromatic2/70',
        'df/theme/chromatic2/40'
      ],
      ['tip', 'df/theme/tip/60', 'df/theme/tip/50', 'df/theme/tip/30', 'df/theme/tip/80']
    ] as const;

    expect(palettes.map(({ slot }) => slot)).toEqual(expected.map(([slot]) => slot));
    for (const [slot, defaultLight, defaultDark, altLight, altDark] of expected) {
      const palette = palettes.find((item) => item.slot === slot);
      expect(palette?.default.light).toBe(tokens.getTokenValue(defaultLight, 1)().$value.toUpperCase());
      expect(palette?.default.dark).toBe(tokens.getTokenValue(defaultDark, 1)().$value.toUpperCase());
      expect(palette?.alt.light).toBe(tokens.getTokenValue(altLight, 1)().$value.toUpperCase());
      expect(palette?.alt.dark).toBe(tokens.getTokenValue(altDark, 1)().$value.toUpperCase());
    }
    expect(palettes.find(({ slot }) => slot === 'sky')?.default).toMatchObject({
      light: '#104EA4',
      dark: '#61A2FF'
    });
  });

  it('resolves all additional categorical tokens to the reference table swatches', () => {
    const additional = workbench.additionalCategoricalTokens();
    const categorical = new Map(workbench.categorical().map((color) => [color.name, color]));

    expect(additional.map(({ path }) => path)).toEqual([
      'categorical.forest.80',
      'categorical.pumpkin.30',
      'categorical.pumpkin.60',
      'categorical.canary.60',
      'categorical.crimson.80',
      'categorical.sky.90',
      'categorical.teal.50',
      'categorical.teal.70',
      'categorical.lavender.40',
      'categorical.lavender.60'
    ]);
    expect(additional.map(({ token }) => token)).toEqual([
      '--df-color-dataVisualization-categorical-forest-80',
      '--df-color-dataVisualization-categorical-pumpkin-30',
      '--df-color-dataVisualization-categorical-pumpkin-60',
      '--df-color-dataVisualization-categorical-canary-60',
      '--df-color-dataVisualization-categorical-crimson-80',
      '--df-color-dataVisualization-categorical-sky-90',
      '--df-color-dataVisualization-categorical-teal-50',
      '--df-color-dataVisualization-categorical-teal-70',
      '--df-color-dataVisualization-categorical-lavender-40',
      '--df-color-dataVisualization-categorical-lavender-60'
    ]);
    for (const token of additional) {
      const color = categorical.get(token.name);
      expect(token.light).toBe(color?.light);
      expect(token.dark).toBe(color?.dark);
    }
  });

  it('labels sequential and diverging palettes with available token identities', () => {
    expect(workbench.sequential().map((palette) => palette.label)).toEqual([
      'main',
      'alt',
      'Fuchsia',
      'negative',
      'positive',
      'warning',
      'neutral',
      'Teal',
      'muted'
    ]);
    expect(workbench.diverging().map((palette) => palette.label)).toEqual([
      'positive / negative',
      'sky / warning / negative',
      'violet / neutral / warning'
    ]);
  });

  it('retains the categorical preset counts and optional missing-value color', () => {
    expect(workbench.presetIndices()).toEqual([0, 1, 2]);
    expect(workbench.presetValues()).toEqual(['--df-theme-primary-60', '--df-theme-danger-30', '--df-theme-tip-60']);
    workbench.changeCount(5);
    expect(workbench.presetIndices()).toEqual([0, 1, 2, 3, 4]);
    workbench.addNeutral.set(true);
    expect(workbench.presetIndices()).toEqual([0, 1, 2, 3, 4, 15]);
  });

  it('keeps custom selection ordered, bounded and independent of presets', () => {
    for (let index = 0; index < 8; index++) workbench.toggleColor(index);
    expect(workbench.custom()).toEqual([0, 1, 2, 3, 4, 5]);
    workbench.selectedPreset.set(1);
    expect(workbench.custom()).toEqual([0, 1, 2, 3, 4, 5]);
    workbench.toggleColor(1);
    expect(workbench.custom()).toEqual([0, 2, 3, 4, 5]);
    workbench.toggleColor(-1);
    workbench.toggleColor(20);
    expect(workbench.custom()).toEqual([0, 2, 3, 4, 5]);
  });

  it('reorders selected colors and their chart and copy values without moving past the ends', () => {
    workbench.custom.set([0, 2, 3]);
    workbench.moveColor(0, -1);
    workbench.moveColor(2, 1);
    expect(workbench.custom()).toEqual([0, 2, 3]);

    workbench.moveColor(1, -1);
    expect(workbench.custom()).toEqual([2, 0, 3]);
    expect(workbench.customValues()).toEqual([
      '--df-color-dataVisualization-categorical-default-tip',
      '--df-color-dataVisualization-categorical-default-sky',
      '--df-color-dataVisualization-categorical-teal-50'
    ]);
    expect(chartDataRows(workbench.customChart(), '').map((row) => row.label)).toEqual([
      'Violet 60',
      'Sky 60',
      'Teal 50'
    ]);
    expect(workbench.reorderAnnouncement()).toBe('Violet 60 moved to position 1 of 3');
    workbench.moveColor(0, 1);
    expect(workbench.custom()).toEqual([0, 2, 3]);
  });

  it('copies Data Visualization tokens when available and hex values otherwise', () => {
    workbench.toggleColor(0);
    workbench.toggleColor(3);
    expect(workbench.customValues()).toEqual([
      '--df-color-dataVisualization-categorical-default-sky',
      '--df-color-dataVisualization-categorical-teal-50'
    ]);

    theme.set('dark');
    expect(workbench.customValues()).toEqual([
      '--df-color-dataVisualization-categorical-default-sky',
      '--df-color-dataVisualization-categorical-teal-50'
    ]);
  });

  it.each(['--df-theme-primary-60', '#14B8A6', '--df-theme-primary-60, #14B8A6'])(
    'shows a shared success toast after copying %s',
    async (value) => {
      const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
      const toasts = TestBed.inject(ToastService);

      await workbench.copy(value);

      expect(writeText).toHaveBeenCalledExactlyOnceWith(value);
      expect(toasts.toasts()).toEqual([expect.objectContaining({ text: `Copied ${value}`, type: 'success' })]);
    }
  );

  it('shows a shared danger toast without a success toast when copying fails', async () => {
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('Clipboard permission denied'));
    const toasts = TestBed.inject(ToastService);

    await workbench.copy('#14B8A6');

    expect(toasts.toasts()).toEqual([
      expect.objectContaining({ text: 'Could not copy the color value', type: 'danger' })
    ]);
  });

  it('classifies palette findings for issue-specific mitigation guidance', () => {
    expect(validatePalette(['#FFFFFF']).issues).toContainEqual(expect.objectContaining({ kind: 'surface-contrast' }));
    expect(validatePalette(['#FFFFFF', '#FFFFFF']).issues).toContainEqual(
      expect.objectContaining({ kind: 'adjacent-colors' })
    );
    expect(validatePalette(['#000000', '#FFFFFF', '#000000']).issues).toContainEqual(
      expect.objectContaining({ kind: 'pairwise-colors' })
    );
    expect(validatePalette(Array(7).fill('#000000')).issues).toContainEqual(
      expect.objectContaining({ kind: 'palette-size' })
    );
  });

  it('uses Design Factory icon classes for validation severities', () => {
    expect(getSeverityStyle('error')).toEqual({ text: 'text-danger', icon: 'fa-light fa-circle-exclamation' });
    expect(getSeverityStyle('warning')).toEqual({ text: 'text-warning', icon: 'fa-light fa-triangle-exclamation' });
    expect(getSeverityStyle('info')).toEqual({ text: 'text-info', icon: 'fa-light fa-circle-info' });
  });

  it('returns no findings for a single color that meets the surface contrast guidance', () => {
    expect(validatePalette(['#0C66E1']).issues).toEqual([]);
  });

  it('validates the closing color pair for pie charts', () => {
    workbench.chartType.set('pie');
    for (const name of ['Sky 60', 'Teal 50', 'Violet 60']) {
      workbench.toggleColor(workbench.categorical().findIndex((color) => color.name === name));
    }
    const result = workbench.validation();

    expect(workbench.customColors()).toEqual(['#0C66E1', '#14B8A6', '#9240CC']);
    expect(result?.contrast_ok).toBe(false);
    expect(result?.issues).toContainEqual(
      expect.objectContaining({ kind: 'adjacent-colors', affected_colors: [0, 2] })
    );
    expect(result?.issues).not.toContainEqual(
      expect.objectContaining({ kind: 'pairwise-colors', affected_colors: [0, 2] })
    );
  });

  it('keeps raw palette assessments independent of mitigations on the selected chart', () => {
    expect(workbench.chartGuidance()).toBeNull();
    workbench.custom.set([0, 2]);
    const raw = workbench.chartGuidance()?.charts;
    workbench.chartType.set('scatter');
    expect(workbench.chartGuidance()?.pending).toBe(true);
    workbench.setMitigation('shapes', true);
    expect(workbench.chartGuidance()?.pending).toBe(false);
    expect(workbench.chartGuidance()?.charts).toEqual(raw);
    workbench.chartType.set('line');
    expect(workbench.chartGuidance()?.pending).toBe(true);
    expect(workbench.mitigationOptions().some((option) => option.id === 'shapes')).toBe(false);
    workbench.custom.set([]);
    expect(workbench.chartGuidance()).toBeNull();
  });

  it('does not let direct labels hide background visibility issues on filled charts', () => {
    workbench.custom.set([workbench.categorical().findIndex((color) => color.name === 'Canary 60')]);
    workbench.setMitigation('labels', true);
    expect(workbench.chartGuidance()?.findings).toContainEqual(
      expect.objectContaining({ kind: 'surface-contrast', status: 'needs-attention' })
    );
    expect(workbench.customChart().series).toMatchObject([{ label: { show: true } }]);
    workbench.setMitigation('outlines', true);
    expect(workbench.chartGuidance()?.findings).toContainEqual(
      expect.objectContaining({ kind: 'surface-contrast', status: 'mitigated' })
    );
    expect(workbench.customChart().series).toMatchObject([{ data: [{ itemStyle: { borderWidth: 2 } }] }]);
    workbench.chartType.set('line');
    expect(workbench.chartGuidance()?.pending).toBe(true);
  });

  it('combines scatter shapes and outlines independently and restores unresolved issues when toggled off', () => {
    workbench.custom.set([0, 2, workbench.categorical().findIndex((color) => color.name === 'Canary 60')]);
    workbench.chartType.set('scatter');
    workbench.setMitigation('shapes', true);
    expect(workbench.chartGuidance()?.findings).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ kind: 'series-identification', status: 'mitigated' }),
        expect.objectContaining({ kind: 'surface-contrast', status: 'needs-attention' })
      ])
    );
    workbench.setMitigation('outlines', true);
    expect(workbench.chartGuidance()?.pending).toBe(false);
    expect((workbench.customChart().series as { symbol: string }[]).slice(0, 2).map((item) => item.symbol)).toEqual([
      `path://${workbench.markerPaths[0]}`,
      `path://${workbench.markerPaths[1]}`
    ]);
    workbench.setMitigation('shapes', false);
    expect(workbench.chartGuidance()?.findings).toContainEqual(
      expect.objectContaining({ kind: 'series-identification', status: 'needs-attention' })
    );
    expect(workbench.customChart().series).toMatchObject([
      { symbol: 'circle' },
      { symbol: 'circle' },
      { symbol: 'circle' }
    ]);
  });

  it('adds line halos without duplicating accessible chart data and distinguishes series with line styles', () => {
    workbench.custom.set([0, 2, workbench.categorical().findIndex((color) => color.name === 'Canary 60')]);
    workbench.chartType.set('line');
    const rows = chartDataRows(workbench.customChart(), '');
    workbench.setMitigation('line-styles', true);
    expect(workbench.chartGuidance()?.findings).toContainEqual(
      expect.objectContaining({ kind: 'surface-contrast', status: 'needs-attention' })
    );
    workbench.setMitigation('line-halos', true);
    expect(workbench.chartGuidance()?.pending).toBe(false);
    expect(chartDataRows(workbench.customChart(), '')).toEqual(rows);
    expect(workbench.customChart().series).toMatchObject([
      { id: 'palette-line-halo-0', silent: true, lineStyle: { width: 6 } },
      { lineStyle: { width: 2, type: 'solid' } },
      { id: 'palette-line-halo-1', silent: true },
      { lineStyle: { type: [8, 4] } },
      { id: 'palette-line-halo-2', silent: true },
      { lineStyle: { type: [2, 4] } }
    ]);
  });

  it.each(['pie', 'area'] as const)('separates boundary visibility from identification for %s', (type) => {
    workbench.custom.set([0, 2]);
    workbench.chartType.set(type);
    workbench.setMitigation('outlines', true);
    expect(workbench.chartGuidance()?.findings).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ kind: 'boundaries', status: 'mitigated' }),
        expect.objectContaining({ kind: 'series-identification', status: 'needs-attention' })
      ])
    );
    workbench.setMitigation('labels', true);
    expect(workbench.chartGuidance()?.pending).toBe(false);
    expect(workbench.customChart().series).toMatchObject(
      type === 'area' ? [{ endLabel: { show: true } }, { endLabel: { show: true } }] : [{ label: { show: true } }]
    );
  });

  it.each(['light', 'dark'] as const)('evaluates combined problems and valid single colors in %s theme', (mode) => {
    const background = mode === 'light' ? '#FFFFFF' : '#000000';
    const foreground = mode === 'light' ? '#000000' : '#FFFFFF';
    const colors = [
      { name: 'A', hex: background },
      { name: 'B', hex: background }
    ];
    for (const type of ['bar', 'line', 'scatter', 'pie', 'area'] as const) {
      const raw = chartFindings(colors, background, foreground, type);
      expect(raw).toContainEqual(expect.objectContaining({ kind: 'surface-contrast', colors: ['A', 'B'] }));
      const applied = chartFindings(colors, background, foreground, type, {
        outlines: true,
        'line-halos': true,
        shapes: true,
        markers: true,
        labels: true
      });
      expect(applied.every((finding) => finding.status === 'mitigated')).toBe(true);
      expect(chartFindings([{ name: 'Visible', hex: foreground }], background, foreground, type)).toEqual([]);
    }
    const insufficient = chartFindings(colors, background, background, 'scatter', { outlines: true, shapes: true });
    expect(insufficient).toContainEqual(
      expect.objectContaining({ kind: 'surface-contrast', status: 'needs-attention' })
    );
  });

  it('renders a unique marker shape for all six custom line series', () => {
    workbench.custom.set([0, 1, 2, 3, 4, 5]);
    workbench.chartType.set('line');
    workbench.addMarkers.set(true);
    const series = workbench.customChart().series as { symbol: string }[];
    expect(new Set(series.map(({ symbol }) => symbol)).size).toBe(6);
  });

  it('calculates the APCA reference from resolved values on both surfaces', () => {
    const color = workbench.categorical()[0];
    expect(color.lcLight).toBe(apcaLc(color.light, '#FFFFFF'));
    expect(color.lcDark).toBe(apcaLc(color.dark, '#1A1A1A'));
    expect(color.worst).toBe(Math.min(color.lcLight, color.lcDark));
  });

  it('chooses the candidate foreground with the stronger APCA contrast', () => {
    expect(textColorFor('#14B8A6')).toBe('#000835');
    expect(textColorFor('#CC468A')).toBe('#FFFFFF');
  });

  it('uses APCA to choose light and dark foregrounds for heatmap fills', () => {
    expect(apcaTextColorFor('#430F0C')).toBe('#FFFFFF');
    expect(apcaTextColorFor('#F0FFEC')).toBe('#000835');
  });

  it('keeps preset previews on white and validates custom palettes against the dark chart background', () => {
    workbench.toggleColor(0);
    theme.set('dark');
    expect(workbench.categorical()[0].hex).toBe('#61A2FF');
    expect(workbench.presetChart().backgroundColor).toBe('#FFFFFF');
    expect(workbench.customChart().backgroundColor).toBe('#1A1A1A');
    expect(workbench.validation()).toEqual(validatePalette(workbench.customColors(), '#1A1A1A'));
    expect(workbench.validation()?.min_lc).not.toBe(validatePalette(workbench.customColors()).min_lc);
  });

  it('keeps area fills opaque so chart colors match validation colors', () => {
    workbench.chartType.set('area');
    const series = workbench.presetChart().series as { areaStyle?: { opacity?: number } }[];

    expect(series.length).toBeGreaterThan(0);
    expect(series.every(({ areaStyle }) => areaStyle?.opacity === 1)).toBe(true);
  });

  it('uses at most seven destinations with one distinct APCA color each across themes', () => {
    const chartSeries = () =>
      workbench.apcaUsageChart().series as { name: string; data: { name: string; itemStyle: { color: string } }[] }[];
    const expectedColors = () =>
      workbench
        .categorical()
        .filter((color) => color.name !== 'Cloud (neutral)')
        .slice(0, 7)
        .map((color) => color.hex);

    expect(chartSeries()).toHaveLength(1);
    expect(chartSeries()[0].data).toHaveLength(7);
    expect(new Set(chartSeries()[0].data.map(({ itemStyle }) => itemStyle.color)).size).toBe(7);
    expect(chartSeries()[0].data.map(({ itemStyle }) => itemStyle.color)).toEqual(expectedColors());

    theme.set('dark');

    expect(chartSeries()[0].data).toHaveLength(7);
    expect(chartSeries()[0].data.map(({ itemStyle }) => itemStyle.color)).toEqual(expectedColors());
  });

  it('uses semantic color only on the specific below-SLA chart mark', () => {
    const lightSeries = semanticHighlightChart(false).series as {
      name: string;
      data: unknown[];
      itemStyle?: { color: string };
    }[];
    const darkSeries = semanticHighlightChart(true).series as {
      name: string;
      data: unknown[];
      itemStyle?: { color: string };
    }[];

    expect(lightSeries[0].name).toBe('Service level');
    expect(lightSeries[1]).toMatchObject({
      name: 'Below SLA',
      data: [['Fri', 82]],
      itemStyle: { color: semantic.error }
    });
    expect(darkSeries[1].itemStyle?.color).toBe(semanticDark.error);
  });

  it('uses the same series colors in both category distinguishability examples', () => {
    for (const dark of [false, true]) {
      const original = accessibleCategoryDistinguishabilityNotRecommended(dark).series;
      const recommended = accessibleCategoryDistinguishabilityRecommended(dark).series;

      expect(recommended?.map((series) => series.itemStyle?.color)).toEqual(
        original?.map((series) => series.itemStyle?.color)
      );
      expect(recommended?.map((series) => (series.type === 'line' ? series.lineStyle?.color : undefined))).toEqual(
        original?.map((series) => (series.type === 'line' ? series.lineStyle?.color : undefined))
      );
      expect(recommended?.map((series) => (series.type === 'line' ? series.showSymbol : undefined))).toEqual([
        true,
        true
      ]);
      expect(recommended?.map((series) => (series.type === 'line' ? series.symbol : undefined))).toEqual([
        'circle',
        'square'
      ]);
    }
  });

  it('keeps the recommended alternative chart data visible without an interactive legend', () => {
    for (const dark of [false, true]) {
      const chart = accessibleAlternativesRecommended(dark);
      expect(chart.legend).toBeUndefined();
      expect(chart.series?.[0]).toMatchObject({
        data: [45, 80, 60],
        label: { show: true }
      });
    }
  });

  it('places the semantic guidelines legend below the chart in both themes', () => {
    const fixture = TestBed.createComponent(DatavizEncodingExampleComponent);
    fixture.componentRef.setInput('encoding', 'semantic');
    fixture.detectChanges();
    const chart = fixture.debugElement.query(By.directive(PaletteChartComponent)).injector.get(PaletteChartComponent);

    for (const mode of ['light', 'dark'] as const) {
      theme.set(mode);
      fixture.detectChanges();
      expect(chart.options().legend).toMatchObject({ bottom: 0 });
      expect(chart.options().grid).toMatchObject({ top: 56, bottom: 72 });
    }
    expect(semanticHighlightChart(false).legend).toMatchObject({ top: 4 });
  });

  it('uses categorical colors for ordinary data and semantic red for highlighted series', () => {
    type Series = {
      name: string;
      data: (number | null)[];
      itemStyle?: { color?: string };
      lineStyle?: { color?: string };
    };
    const lightBars = semanticBarChart(false).series as Series[];
    const darkBars = semanticBarChart(true).series as Series[];
    const lightLines = semanticTrendChart(false).series as Series[];
    const darkLines = semanticTrendChart(true).series as Series[];

    expect(lightBars[0].itemStyle?.color).toBe(categorical15Meta[0].lightHex);
    expect(lightBars[1]).toMatchObject({
      name: 'Semantic data',
      data: [null, null, null, null, -20, null],
      itemStyle: { color: semantic.error }
    });
    expect(darkBars[1].itemStyle?.color).toBe(semanticDark.error);
    expect(lightLines.slice(0, 3).map((series) => series.lineStyle?.color)).toEqual([sky[40], violet[50], fuchsia[50]]);
    expect(darkLines.slice(0, 3).map((series) => series.lineStyle?.color)).toEqual([sky[30], violet[30], fuchsia[30]]);
    expect(lightLines.slice(0, 3).every((series) => apcaLc(series.lineStyle!.color!, '#FFFFFF') >= 45)).toBe(true);
    expect(darkLines.slice(0, 3).every((series) => apcaLc(series.lineStyle!.color!, '#1A1A1A') >= 45)).toBe(true);
    expect(lightLines[3].lineStyle?.color).toBe(semantic.error);
    expect(darkLines[3].lineStyle?.color).toBe(semanticDark.error);
    expect(semanticTrendChart(false).grid).toMatchObject({ bottom: 72 });
    expect(semanticTrendChart(false).legend).toMatchObject({ bottom: 0 });
  });

  it('emphasizes only Europe with the primary color and uses neutral for other regions', () => {
    const tokens = TestBed.inject(TokensService);
    const token = 'df/color/dataVisualization/categorical/neutral/60';
    const lightNeutral = tokens.getTokenValue(token, 2)().$value;
    const lightSeries = neutralOtherChart(false, lightNeutral).series as {
      data: { value: number; itemStyle: { color: string } }[];
    }[];

    expect(lightSeries[0].data.map(({ itemStyle }) => itemStyle.color)).toEqual([
      '#0C66E1',
      lightNeutral,
      lightNeutral,
      lightNeutral
    ]);
    expect(lightSeries[0].data[3].value).toBe(13);

    theme.set('dark');
    const darkNeutral = tokens.getTokenValue(token, 2)().$value;
    const darkSeries = neutralOtherChart(true, darkNeutral).series as {
      data: { value: number; itemStyle: { color: string } }[];
    }[];

    expect(darkSeries[0].data.slice(1).map(({ itemStyle }) => itemStyle.color)).toEqual([
      darkNeutral,
      darkNeutral,
      darkNeutral
    ]);
  });

  it('shows a neutral guidelines legend matching the chart colors in both themes', () => {
    const fixture = TestBed.createComponent(DatavizEncodingExampleComponent);
    fixture.componentRef.setInput('encoding', 'neutral');
    fixture.detectChanges();
    const chart = fixture.debugElement.query(By.directive(PaletteChartComponent)).injector.get(PaletteChartComponent);
    const element: HTMLElement = fixture.nativeElement;

    expect([...element.querySelectorAll('li')].map((item) => item.textContent?.trim())).toEqual([
      'Europe (emphasis)',
      'Asia, Americas and Other (context)'
    ]);
    for (const mode of ['light', 'dark'] as const) {
      theme.set(mode);
      fixture.detectChanges();
      const series = chart.options().series as { data: { itemStyle: { color: string } }[] }[];
      const swatches = element.querySelectorAll<HTMLElement>('.legend-swatch');
      const expected = document.createElement('span');
      expected.style.backgroundColor = series[0].data[0].itemStyle.color;
      expect(swatches[0].style.backgroundColor).toBe(expected.style.backgroundColor);
      expected.style.backgroundColor = series[0].data[1].itemStyle.color;
      expect(swatches[1].style.backgroundColor).toBe(expected.style.backgroundColor);
    }
  });

  it('copies the CSS variable from the shared token card and reports failures', async () => {
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
    const toast = vi.spyOn(TestBed.inject(ToastService), 'addToast');
    const fixture = TestBed.createComponent(DfdTokenExampleComponent);
    fixture.componentRef.setInput('path', 'df/color/dataVisualization/semantic/positive/30');
    fixture.componentRef.setInput('value', '#aabbcc');
    fixture.componentRef.setInput('type', 'color');
    fixture.detectChanges();

    await fixture.componentInstance.copyValue();
    expect(writeText).toHaveBeenCalledWith('--df-color-dataVisualization-semantic-positive-30');
    expect(toast).toHaveBeenCalledWith(
      '--df-color-dataVisualization-semantic-positive-30 copied to clipboard',
      'success'
    );

    writeText.mockRejectedValueOnce(new Error('Clipboard permission denied'));
    await fixture.componentInstance.copyValue();
    expect(toast).toHaveBeenLastCalledWith(
      'Could not copy --df-color-dataVisualization-semantic-positive-30',
      'danger'
    );
  });

  it('uses APCA foregrounds for sequential heatmap labels', () => {
    const heatmapSeries = workbench.sequentialHeatmap().series as {
      data: { value: number[]; label: { color: string } }[];
    }[];
    const heatmap = heatmapSeries[0];
    const lightCell = heatmap.data.find((cell) => cell.value[2] === 44);
    const darkCell = heatmap.data.find((cell) => cell.value[2] === 100);

    expect(lightCell?.label.color).toBe('#000835');
    expect(darkCell?.label.color).toBe('#FFFFFF');
  });

  it('uses cell-specific foregrounds for diverging heatmap values', () => {
    const heatmapSeries = divergingHeatmap(false, [
      '#430F0C',
      '#430F0C',
      '#430F0C',
      '#430F0C',
      '#430F0C',
      '#F0FFEC',
      '#F0FFEC',
      '#F0FFEC',
      '#F0FFEC',
      '#F0FFEC',
      '#F0FFEC'
    ]).series as {
      data: { value: number[]; label: { color: string } }[];
    }[];
    const darkCell = heatmapSeries[0].data.find((cell) => cell.value[2] === 18);
    const lightCell = heatmapSeries[0].data.find((cell) => cell.value[2] === -15);

    expect(darkCell?.label.color).toBe('#FFFFFF');
    expect(lightCell?.label.color).toBe('#000835');
  });

  it('uses opaque marks for every categorical scatter series', () => {
    const series = categoricalChart([0, 2, 4], workbench.categorical(), 'scatter', false).series as {
      itemStyle?: { opacity?: number };
    }[];

    expect(series.every((item) => item.itemStyle?.opacity === 1)).toBe(true);
  });

  it('exposes heatmap and categorical chart data as table rows', () => {
    const heatmapRows = chartDataRows(workbench.divergingHeatmap(), '%');
    const barRows = chartDataRows(categoricalChart([0, 1, 2], workbench.categorical(), 'bar', false), '');

    expect(heatmapRows).toHaveLength(20);
    expect(heatmapRows).toContainEqual({ series: 'Series 1', label: 'EMEA / Q1', value: '8%' });
    expect(barRows).toHaveLength(3);
    expect(barRows.map((row) => row.label)).toEqual(
      workbench
        .categorical()
        .slice(0, 3)
        .map((color) => color.name)
    );
  });

  it('extends the trend axis to include the highest series value', () => {
    expect(semanticTrendChart(false).yAxis).toMatchObject({ max: 'dataMax' });
  });

  it('leaves only Teal and Fuchsia steps without published tokens', () => {
    const expectedUnavailable = [
      ...Array.from({ length: 9 }, (_, index) => `sequential.Fuchsia.${(index + 1) * 10}`),
      ...Array.from({ length: 6 }, (_, index) => `sequential.Teal.${(index + 2) * 10}`)
    ].sort();

    for (const mode of ['light', 'dark'] as const) {
      theme.set(mode);
      for (const palette of [...workbench.sequential(), ...workbench.diverging()]) {
        for (const step of palette.steps) {
          expect(step.hex).toMatch(/^#[\dA-F]{6}$/i);
          if (step.token) expect(step.token).toMatch(/^--df-/);
        }
      }

      const unavailable = [
        ...workbench
          .sequential()
          .flatMap((palette) =>
            palette.steps.flatMap((step, index) =>
              step.token === null
                ? [`sequential.${palette.name}.${(palette.name === 'Teal' ? 20 : 10) + index * 10}`]
                : []
            )
          ),
        ...workbench
          .diverging()
          .flatMap((palette) =>
            palette.steps.flatMap((step, index) => (step.token === null ? [`diverging.${palette.name}.${index}`] : []))
          )
      ].sort();
      expect(unavailable).toEqual(expectedUnavailable);
    }
  });

  it('uses categorical alt tokens in the Core Secondary comparison preset', () => {
    workbench.count.set(6);
    const tokens = TestBed.inject(TokensService);
    const comparisonIndex = workbench.presets().findIndex((preset) => preset.label === 'Core Secondary (6 colors)');
    const token = '--df-color-dataVisualization-categorical-alt-sky';
    const hex = tokens.getTokenValue('df/color/dataVisualization/categorical/alt/sky', 2)().$value.toUpperCase();

    workbench.selectedPreset.set(comparisonIndex);

    expect(comparisonIndex).toBeGreaterThanOrEqual(0);
    expect(workbench.presetColors()[10]).toMatchObject({ hex, token });
    expect(workbench.presetValues()).toContain(token);
    expect(JSON.stringify(workbench.presetChart())).toContain(hex);
    theme.set('dark');
    const previewColor = workbench.presetPreview().find((color) => color.name === 'Sky 30');
    const lightHex = tokens.getTokenValueForTheme('df/color/dataVisualization/categorical/alt/sky', 'light').$value;
    expect(previewColor).toMatchObject({ light: lightHex.toUpperCase(), copyValue: token });
    expect(JSON.stringify(workbench.presetChart())).toContain(lightHex.toUpperCase());
    expect(workbench.presetChart().backgroundColor).toBe('#FFFFFF');
  });

  it('updates both diverging examples from the selected composed palette', () => {
    workbench.divergingIndex.set(1);
    const expected = workbench
      .activeDiverging()
      .steps.map((step) => step.hex)
      .reverse();
    expect(workbench.divergingBubble().visualMap).toMatchObject({ inRange: { color: expected } });
    expect(workbench.divergingHeatmap().visualMap).toMatchObject({ inRange: { color: expected } });
  });
});
