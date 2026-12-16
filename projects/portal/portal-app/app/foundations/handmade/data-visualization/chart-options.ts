import type {
  BarSeriesOption,
  EChartsOption,
  HeatmapSeriesOption,
  LineSeriesOption,
  PieSeriesOption,
  ScatterSeriesOption
} from 'echarts';
import { categorical15Meta, fuchsia, semantic, semanticDark, sky, violet } from './dataviz-colors';
import { diverging } from './palette-data';
import { apcaTextColorFor, chartOutlineColor } from './color-utils';

export type CategoricalChartType = 'bar' | 'line' | 'pie' | 'area' | 'scatter';
// Remove the index signature before omitting series, so named ECharts options retain their types.
type ChartOptions = Omit<{ [K in keyof EChartsOption as string extends K ? never : K]: EChartsOption[K] }, 'series'> & {
  series?: (BarSeriesOption | HeatmapSeriesOption | LineSeriesOption | PieSeriesOption | ScatterSeriesOption)[];
};
export const categoricalMarkerPaths = [
  'M8 2a6 6 0 1 0 0 12a6 6 0 1 0 0-12',
  'M2 2H14V14H2Z',
  'M8 1L15 15H1Z',
  'M8 0L16 8L8 16L0 8Z',
  'M5 1H11V5H15V11H11V15H5V11H1V5H5Z',
  'M8 0L10 5L16 6L12 10L13 16L8 13L3 16L4 10L0 6L6 5Z'
];
export const categoricalLineDashes = [[], [8, 4], [2, 4], [8, 3, 2, 3], [12, 4], [2, 3, 2, 3, 8, 3]];

interface PaletteColor {
  name: string;
  light: string;
  dark: string;
}

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const occupancy = [
  [44, 40, 48, 58, 66, 78, 90, 84, 62, 54, 46, 50],
  [46, 42, 52, 60, 70, 82, 93, 88, 66, 56, 48, 52],
  [50, 46, 56, 64, 74, 86, 95, 90, 70, 60, 52, 56],
  [54, 50, 60, 68, 78, 90, 97, 92, 74, 64, 56, 60],
  [60, 56, 66, 76, 84, 94, 99, 96, 80, 70, 62, 66],
  [72, 68, 76, 84, 90, 97, 100, 98, 88, 80, 72, 76],
  [68, 64, 72, 80, 88, 95, 99, 97, 84, 76, 68, 72]
];

const demand = [
  { name: 'Paris', x: 58, y: 145, size: 24, score: 48 },
  { name: 'London', x: 64, y: 168, size: 32, score: 56 },
  { name: 'Dubai', x: 72, y: 220, size: 38, score: 68 },
  { name: 'Singapore', x: 78, y: 235, size: 36, score: 76 },
  { name: 'New York', x: 82, y: 255, size: 42, score: 84 },
  { name: 'Barcelona', x: 70, y: 188, size: 28, score: 62 },
  { name: 'Bangkok', x: 86, y: 205, size: 30, score: 72 },
  { name: 'Tokyo', x: 66, y: 195, size: 27, score: 64 },
  { name: 'Sydney', x: 60, y: 176, size: 22, score: 54 },
  { name: 'Rome', x: 74, y: 198, size: 29, score: 70 }
];

const performance = [
  { x: 72, y: 15, size: 20, name: 'Paris' },
  { x: 85, y: 8, size: 16, name: 'London' },
  { x: 60, y: -12, size: 18, name: 'Berlin' },
  { x: 90, y: 18, size: 22, name: 'New York' },
  { x: 45, y: -18, size: 20, name: 'Tokyo' },
  { x: 78, y: 5, size: 14, name: 'Dubai' },
  { x: 55, y: -8, size: 16, name: 'Sydney' },
  { x: 82, y: 12, size: 18, name: 'Singapore' },
  { x: 68, y: -3, size: 12, name: 'Barcelona' },
  { x: 40, y: -15, size: 18, name: 'Mumbai' },
  { x: 95, y: 20, size: 24, name: 'Zurich' },
  { x: 50, y: -10, size: 15, name: 'Bangkok' },
  { x: 75, y: 2, size: 11, name: 'Rome' },
  { x: 88, y: 14, size: 19, name: 'Hong Kong' },
  { x: 62, y: -5, size: 13, name: 'Madrid' }
];

const regions = ['EMEA', 'APAC', 'Americas', 'Middle East', 'Africa'];
const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
const variance = [
  [8, 12, 5, -3],
  [-6, 2, 10, 15],
  [4, -8, -2, 7],
  [18, 14, 9, 3],
  [-12, -15, -5, 1]
];

function interpolateColor(start: string, end: string, amount: number): string {
  const startChannels = [1, 3, 5].map((index) => parseInt(start.slice(index, index + 2), 16));
  const endChannels = [1, 3, 5].map((index) => parseInt(end.slice(index, index + 2), 16));
  const channels = startChannels.map((channel, index) => Math.round(channel + (endChannels[index] - channel) * amount));
  return `#${channels.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

function heatmapLabelColor(value: number, min: number, max: number, stops: readonly string[]): string {
  const position = Math.max(0, Math.min(1, (value - min) / (max - min))) * (stops.length - 1);
  const lowerIndex = Math.min(Math.floor(position), stops.length - 2);
  const cellColor = interpolateColor(stops[lowerIndex], stops[lowerIndex + 1], position - lowerIndex);
  return apcaTextColorFor(cellColor);
}

function axes(dark: boolean) {
  const text = dark ? '#E6E6E6' : '#333333';
  const line = dark ? '#666666' : '#CCCCCC';
  return { text, line, background: dark ? '#242424' : '#FFFFFF' };
}

export function categoricalChart(
  indices: number[],
  palette: readonly PaletteColor[],
  type: CategoricalChartType,
  dark: boolean,
  style = axes(dark),
  addMarkers?: boolean,
  options: {
    directLabels?: boolean;
    outlines?: boolean;
    scatterShapes?: boolean;
    lineStyles?: boolean;
    lineHalos?: boolean;
  } = {}
): ChartOptions {
  const names = indices.map((index) => palette[index].name);
  const colors = indices.map((index) => palette[index][dark ? 'dark' : 'light']);
  const markers = addMarkers === true && type === 'line';
  const outline = (color: string) =>
    options.outlines ? { borderColor: chartOutlineColor(color, style), borderWidth: 2 } : {};
  if (type === 'pie') {
    return {
      backgroundColor: style.background,
      tooltip: { trigger: 'item' },
      series: [
        {
          type: 'pie',
          radius: ['30%', '65%'],
          data: names.map((name, index) => ({
            name,
            value: 16 + index * 7 + ((index + 1) % 3) * 4,
            itemStyle: { color: colors[index], ...outline(colors[index]) }
          })),
          label: {
            show: options.directLabels ?? true,
            color: style.text,
            formatter: options.directLabels ? '{b}: {c} ({d}%)' : '{b}: {d}%'
          }
        }
      ]
    };
  }
  if (type === 'line' || type === 'area') {
    return {
      backgroundColor: style.background,
      grid: { left: 35, right: type === 'area' && options.directLabels ? 140 : 14, top: 25, bottom: 35 },
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: months.slice(0, 6), axisLabel: { color: style.text } },
      yAxis: {
        type: 'value',
        axisLabel: { color: style.text },
        splitLine: { lineStyle: { color: style.line } }
      },
      series: names.flatMap((name, index): LineSeriesOption[] => {
        const data = months.slice(0, 6).map((_, month) => 28 + index * 11 + month * 5 + ((index * 3 + month) % 4) * 3);
        const dash = type === 'line' && options.lineStyles ? categoricalLineDashes[index] : [];
        const lineType = dash.length ? dash : 'solid';
        const series: LineSeriesOption = {
          type: 'line' as const,
          name,
          data,
          z: 2,
          itemStyle: {
            color: colors[index],
            opacity: 1,
            ...(type === 'line' && options.lineHalos ? { borderColor: style.text, borderWidth: 2 } : {})
          },
          lineStyle: {
            color: type === 'area' && options.outlines ? chartOutlineColor(colors[index], style) : colors[index],
            width: 2,
            type: lineType
          },
          areaStyle: type === 'area' ? { opacity: 1 } : undefined,
          stack: type === 'area' ? 'total' : undefined,
          symbol: markers ? `path://${categoricalMarkerPaths[index % categoricalMarkerPaths.length]}` : 'circle',
          showSymbol: type === 'line' ? addMarkers : false,
          showAllSymbol: markers ? true : undefined,
          symbolSize: markers ? 10 : 7,
          endLabel: {
            show: type === 'area' && options.directLabels,
            formatter: '{a}: {c}',
            color: style.text,
            backgroundColor: style.background,
            padding: 4,
            fontSize: 11,
            width: 125,
            overflow: 'truncate'
          }
        };
        if (type !== 'line' || !options.lineHalos) return [series];
        return [
          {
            id: `palette-line-halo-${index}`,
            type: 'line',
            data,
            silent: true,
            tooltip: { show: false, trigger: 'none' },
            showSymbol: false,
            lineStyle: { color: style.text, width: 6, type: lineType },
            z: 1
          },
          series
        ];
      })
    };
  }
  if (type === 'scatter') {
    return {
      backgroundColor: style.background,
      grid: { left: 35, right: 14, top: 25, bottom: 35 },
      tooltip: { trigger: 'item' },
      xAxis: { type: 'value', axisLabel: { color: style.text } },
      yAxis: {
        type: 'value',
        axisLabel: { color: style.text },
        splitLine: { lineStyle: { color: style.line } }
      },
      series: names.map((name, index) => ({
        type: 'scatter' as const,
        name,
        data: Array.from({ length: 8 }, (_, point) => [
          22 + point * 8 + (index % 2) * 2,
          24 + index * 10 + point * 4 + ((index + point) % 3) * 3
        ]),
        itemStyle: { color: colors[index], opacity: 1, ...outline(colors[index]) },
        symbol: options.scatterShapes
          ? `path://${categoricalMarkerPaths[index % categoricalMarkerPaths.length]}`
          : 'circle',
        symbolSize: options.scatterShapes ? 12 : 8
      }))
    };
  }
  return {
    backgroundColor: style.background,
    grid: { left: 28, right: 12, top: 24, bottom: 35 },
    tooltip: { trigger: 'item' },
    xAxis: {
      type: 'category',
      data: names,
      axisLabel: { color: style.text, interval: 0, rotate: 0, fontSize: 9 }
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: style.text },
      splitLine: { lineStyle: { color: style.line } }
    },
    series: [
      {
        type: 'bar',
        barMaxWidth: 40,
        label: {
          show: options.directLabels ?? false,
          position: 'top',
          color: style.text,
          formatter: '{b}: {c}',
          fontSize: 9
        },
        data: indices.map((_, position) => ({
          name: names[position],
          value: [85, 64, 72, 50, 43, 36, 28][position] ?? 50,
          itemStyle: { color: colors[position], ...outline(colors[position]) }
        }))
      }
    ]
  };
}

export function apcaCategoricalUsageChart(
  palette: readonly { name: string; hex: string }[],
  style = axes(false)
): ChartOptions {
  const destinations = [
    'Amsterdam',
    'Bangkok',
    'Barcelona',
    'Cape Town',
    'Dubai',
    'Hong Kong',
    'Lisbon',
    'London',
    'Mexico City',
    'New York',
    'Paris',
    'Rome',
    'Singapore',
    'Sydney',
    'Tokyo'
  ];
  const bookings = [86, 68, 72, 64, 61, 57, 54, 51, 48, 45, 79, 42, 38, 34, 29];
  const categoryColors = palette.filter((color) => color.name !== 'Cloud (neutral)');
  const visibleDestinations = destinations.slice(0, Math.min(7, categoryColors.length));
  const data = visibleDestinations.map((name, index) => ({
    name,
    value: bookings[index],
    itemStyle: { color: categoryColors[index].hex }
  }));

  return {
    backgroundColor: style.background,
    grid: { left: 88, right: 32, top: 14, bottom: 24 },
    tooltip: { trigger: 'item', formatter: '{b}: {c} thousand bookings' },
    xAxis: {
      type: 'value',
      name: 'Bookings per month (thousands)',
      nameTextStyle: { color: style.text },
      axisLabel: { color: style.text },
      splitLine: { lineStyle: { color: style.line } }
    },
    yAxis: {
      type: 'category',
      name: 'Destinations',
      nameTextStyle: { color: style.text },
      data: data.map(({ name }) => name),
      inverse: true,
      axisLabel: { color: style.text }
    },
    series: [{ name: 'Bookings', type: 'bar', data }]
  };
}

export function sequentialHeatmap(colors: readonly string[], dark: boolean, style = axes(dark)): ChartOptions {
  const stops = [0, 1, 2, 4, 6, 8].map((position) => colors[Math.round((position * (colors.length - 1)) / 8)]);
  return {
    backgroundColor: style.background,
    grid: { left: 42, right: 80, top: 20, bottom: 25 },
    tooltip: { trigger: 'item' },
    xAxis: { type: 'category', data: months, axisLabel: { color: style.text, fontSize: 9 } },
    yAxis: { type: 'category', data: days, inverse: true, axisLabel: { color: style.text } },
    visualMap: {
      min: 38,
      max: 100,
      calculable: true,
      orient: 'vertical',
      right: 0,
      top: 'center',
      inRange: { color: stops },
      textStyle: { color: style.text }
    },
    series: [
      {
        type: 'heatmap',
        data: occupancy.flatMap((row, day) =>
          row.map((value, month) => ({
            value: [month, day, value],
            label: { color: heatmapLabelColor(value, 38, 100, stops) }
          }))
        ),
        label: {
          show: true,
          fontSize: 9,
          color: style.text,
          formatter: (params) => `${(params.value as number[])[2]}%`
        },
        itemStyle: { borderWidth: 1, borderColor: style.background }
      }
    ]
  };
}

export function sequentialBubble(colors: readonly string[], dark: boolean, style = axes(dark)): ChartOptions {
  const stops = [1, 3, 5, 7, 8].map((position) => colors[Math.round((position * (colors.length - 1)) / 8)]);
  return {
    backgroundColor: style.background,
    grid: { left: 48, right: 70, top: 20, bottom: 45 },
    tooltip: { trigger: 'item' },
    xAxis: {
      type: 'value',
      name: 'Occupancy (%)',
      min: 50,
      max: 90,
      nameLocation: 'middle',
      nameGap: 28,
      axisLabel: { color: style.text }
    },
    yAxis: {
      type: 'value',
      name: 'ADR (EUR)',
      min: 130,
      max: 270,
      axisLabel: { color: style.text }
    },
    visualMap: {
      min: 48,
      max: 84,
      dimension: 3,
      orient: 'vertical',
      right: 0,
      top: 'center',
      calculable: true,
      inRange: { color: stops },
      textStyle: { color: style.text }
    },
    series: [
      {
        type: 'scatter',
        data: demand.map((point) => ({
          name: point.name,
          value: [point.x, point.y, point.size, point.score]
        })),
        symbolSize: (value) => (value as number[])[2],
        label: { show: true, position: 'top', formatter: '{b}', fontSize: 9, color: style.text },
        itemStyle: { borderColor: style.text, borderWidth: 1 }
      }
    ]
  };
}

export function divergingBubble(
  dark: boolean,
  colors: readonly string[] = diverging[0].colors,
  style = axes(dark)
): ChartOptions {
  return {
    backgroundColor: style.background,
    grid: { left: 50, right: 72, top: 18, bottom: 42 },
    tooltip: { trigger: 'item' },
    xAxis: {
      type: 'value',
      name: 'Occupancy (%)',
      min: 30,
      max: 100,
      nameLocation: 'middle',
      nameGap: 28,
      axisLabel: { color: style.text }
    },
    yAxis: {
      type: 'value',
      name: 'Revenue deviation (%)',
      min: -20,
      max: 20,
      axisLabel: { color: style.text },
      splitLine: { lineStyle: { color: style.line } }
    },
    visualMap: {
      min: -20,
      max: 20,
      dimension: 3,
      orient: 'vertical',
      right: 0,
      top: 'center',
      calculable: true,
      inRange: { color: [...colors].reverse() },
      textStyle: { color: style.text }
    },
    series: [
      {
        type: 'scatter',
        data: performance.map((point) => ({
          name: point.name,
          value: [point.x, point.y, point.size, point.y]
        })),
        symbolSize: (value) => (value as number[])[2],
        label: { show: true, position: 'top', formatter: '{b}', fontSize: 9, color: style.text },
        itemStyle: { borderColor: style.background, borderWidth: 1 },
        markLine: {
          silent: true,
          symbol: 'none',
          data: [{ yAxis: 0 }],
          lineStyle: { color: style.line, type: 'dashed' },
          label: { show: false }
        }
      }
    ]
  };
}

export function divergingHeatmap(
  dark: boolean,
  colors: readonly string[] = diverging[0].colors,
  style = axes(dark)
): ChartOptions {
  const stops = [...colors].reverse();
  return {
    backgroundColor: style.background,
    grid: { left: 88, right: 78, top: 20, bottom: 30 },
    tooltip: { trigger: 'item' },
    xAxis: { type: 'category', data: quarters, axisLabel: { color: style.text } },
    yAxis: { type: 'category', data: regions, inverse: true, axisLabel: { color: style.text } },
    visualMap: {
      min: -20,
      max: 20,
      orient: 'vertical',
      right: 0,
      top: 'center',
      calculable: true,
      inRange: { color: stops },
      textStyle: { color: style.text }
    },
    series: [
      {
        type: 'heatmap',
        data: variance.flatMap((row, region) =>
          row.map((value, quarter) => ({
            value: [quarter, region, value],
            label: { color: heatmapLabelColor(value, -20, 20, stops) }
          }))
        ),
        label: {
          show: true,
          fontSize: 10,
          fontWeight: 'bold',
          formatter: (params) => `${(params.value as number[])[2]}%`
        },
        itemStyle: { borderWidth: 1, borderColor: style.background }
      }
    ]
  };
}

export function semanticHighlightChart(
  dark: boolean,
  semanticColor: string = dark ? semanticDark.error : semantic.error,
  legendPosition: 'top' | 'bottom' = 'top'
): ChartOptions {
  const style = axes(dark);
  return {
    backgroundColor: style.background,
    grid: {
      left: 48,
      right: 24,
      top: legendPosition === 'bottom' ? 56 : 84,
      bottom: legendPosition === 'bottom' ? 72 : 36
    },
    tooltip: { trigger: 'axis' },
    legend: { ...(legendPosition === 'bottom' ? { bottom: 0 } : { top: 4 }), textStyle: { color: style.text } },
    xAxis: {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      axisLabel: { color: style.text }
    },
    yAxis: {
      type: 'value',
      name: 'SLA attainment (%)',
      min: 70,
      max: 100,
      axisLabel: { color: style.text },
      nameTextStyle: { color: style.text },
      splitLine: { lineStyle: { color: style.line } }
    },
    series: [
      {
        name: 'Service level',
        type: 'line',
        data: [96, 97, 95, 96, 82, 96, 98],
        showSymbol: false,
        itemStyle: { color: dark ? sky[30] : sky[60] },
        lineStyle: { color: dark ? sky[30] : sky[60], width: 2 },
        markLine: {
          silent: true,
          symbol: 'none',
          data: [{ yAxis: 90, name: 'SLA target' }],
          lineStyle: { color: style.line, type: 'dashed' },
          label: { formatter: 'SLA target', color: style.text }
        }
      },
      {
        name: 'Below SLA',
        type: 'scatter',
        data: [['Fri', 82]],
        symbolSize: 14,
        itemStyle: { color: semanticColor },
        label: { show: true, formatter: 'Below SLA', position: 'top', color: style.text }
      }
    ]
  };
}

export function semanticBarChart(
  dark: boolean,
  semanticColor: string = dark ? semanticDark.error : semantic.error
): ChartOptions {
  const style = axes(dark);
  const dataColor = dark ? categorical15Meta[0].darkHex : categorical15Meta[0].lightHex;
  return {
    backgroundColor: style.background,
    grid: { left: 52, right: 20, top: 84, bottom: 38 },
    tooltip: { trigger: 'axis' },
    legend: { top: 4, textStyle: { color: style.text } },
    xAxis: {
      type: 'category',
      data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      axisLabel: { color: style.text }
    },
    yAxis: {
      type: 'value',
      name: 'Monthly change (%)',
      min: -25,
      max: 100,
      axisLabel: { color: style.text },
      nameTextStyle: { color: style.text },
      splitLine: { lineStyle: { color: style.line } }
    },
    series: [
      {
        name: 'Data',
        type: 'bar',
        barMaxWidth: 46,
        barGap: '-100%',
        data: [75, 42, 58, 12, null, 72],
        itemStyle: { color: dataColor }
      },
      {
        name: 'Semantic data',
        type: 'bar',
        barMaxWidth: 46,
        barGap: '-100%',
        data: [null, null, null, null, -20, null],
        itemStyle: { color: semanticColor }
      }
    ]
  };
}

export function semanticTrendChart(
  dark: boolean,
  semanticColor: string = dark ? semanticDark.error : semantic.error
): ChartOptions {
  const style = axes(dark);
  const dataColors = dark ? [sky[30], violet[30], fuchsia[30]] : [sky[40], violet[50], fuchsia[50]];
  const dates = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return {
    backgroundColor: style.background,
    grid: { left: 48, right: 24, top: 20, bottom: 72 },
    tooltip: { trigger: 'axis' },
    legend: { bottom: 0, textStyle: { color: style.text } },
    xAxis: { type: 'category', data: dates, axisLabel: { color: style.text } },
    yAxis: {
      type: 'value',
      name: 'Normalized index',
      min: 0,
      max: 'dataMax',
      axisLabel: { color: style.text },
      nameTextStyle: { color: style.text },
      splitLine: { lineStyle: { color: style.line } }
    },
    series: [
      {
        name: 'Bookings',
        type: 'line',
        data: [4, 25, 80, 40, 75, 105, 115],
        showSymbol: false,
        itemStyle: { color: dataColors[0] },
        lineStyle: { color: dataColors[0], width: 2 }
      },
      {
        name: 'Hotel demand',
        type: 'line',
        data: [23, 28, 34, 90, 110, 115, 125],
        showSymbol: false,
        itemStyle: { color: dataColors[1] },
        lineStyle: { color: dataColors[1], width: 2 }
      },
      {
        name: 'Travel preferences',
        type: 'line',
        data: [47, 43, 40, 68, 112, 108, 104],
        showSymbol: false,
        itemStyle: { color: dataColors[2] },
        lineStyle: { color: dataColors[2], width: 2 }
      },
      {
        name: 'Semantic data: below target',
        type: 'line',
        data: [90, 63, 58, 55, 50, 42, 20],
        showSymbol: false,
        itemStyle: { color: semanticColor },
        lineStyle: { color: semanticColor, width: 2 }
      }
    ]
  };
}

export function neutralEmphasisColor(dark: boolean): string {
  return dark ? sky[30] : sky[60];
}

export function neutralOtherChart(dark: boolean, neutral: string, type: 'bar' | 'pie' = 'bar'): ChartOptions {
  const style = axes(dark);
  const primary = neutralEmphasisColor(dark);
  const categories = ['Europe', 'Asia', 'Americas', 'Other'];
  const data = [42, 31, 24, 13].map((value, index) => ({
    name: categories[index],
    value,
    itemStyle: { color: index === 0 ? primary : neutral }
  }));
  if (type === 'pie') {
    return {
      backgroundColor: style.background,
      tooltip: { trigger: 'item' },
      series: [{ type: 'pie', radius: ['30%', '65%'], data, label: { color: style.text, formatter: '{b}: {d}%' } }]
    };
  }
  return {
    backgroundColor: style.background,
    grid: { left: 48, right: 20, top: 20, bottom: 40 },
    tooltip: { trigger: 'item' },
    xAxis: {
      type: 'category',
      data: categories,
      axisLabel: { color: style.text }
    },
    yAxis: {
      type: 'value',
      name: 'Routes',
      axisLabel: { color: style.text },
      nameTextStyle: { color: style.text },
      splitLine: { lineStyle: { color: style.line } }
    },
    series: [
      {
        type: 'bar',
        barMaxWidth: 42,
        data
      }
    ]
  };
}

// Accessible Chart Design Examples

export function accessibleCategoryDistinguishabilityNotRecommended(dark: boolean, style = axes(dark)): ChartOptions {
  const colors = [sky[60], violet[60]];

  return {
    backgroundColor: style.background,
    legend: { bottom: 8, textStyle: { color: style.text } },
    grid: { left: 35, right: 14, top: 25, bottom: 70 },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['1', '2', '3', '4', '5', '6'],
      axisLabel: { color: style.text }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 100,
      axisLabel: { color: style.text },
      splitLine: { lineStyle: { color: style.line } }
    },
    series: [
      {
        name: 'Series A',
        type: 'line',
        data: [30, 40, 50, 55, 65, 75],
        lineStyle: { color: colors[0], width: 2 },
        itemStyle: { color: colors[0] },
        showSymbol: false
      },
      {
        name: 'Series B',
        type: 'line',
        data: [25, 35, 45, 60, 70, 80],
        lineStyle: { color: colors[1], width: 2 },
        itemStyle: { color: colors[1] },
        showSymbol: false
      }
    ]
  };
}

export function accessibleCategoryDistinguishabilityRecommended(dark: boolean, style = axes(dark)): ChartOptions {
  const colorSeriesA = sky[60];
  const colorSeriesB = violet[60];

  return {
    backgroundColor: style.background,
    legend: { bottom: 8, textStyle: { color: style.text } },
    grid: { left: 35, right: 14, top: 25, bottom: 70 },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['1', '2', '3', '4', '5', '6'],
      axisLabel: { color: style.text }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 100,
      axisLabel: { color: style.text },
      splitLine: { lineStyle: { color: style.line } }
    },
    series: [
      {
        name: 'Series A',
        type: 'line',
        data: [30, 40, 50, 55, 65, 75],
        lineStyle: { color: colorSeriesA, width: 2 },
        itemStyle: { color: colorSeriesA },
        symbol: 'circle',
        symbolSize: 6,
        showSymbol: true
      },
      {
        name: 'Series B',
        type: 'line',
        data: [25, 35, 45, 60, 70, 80],
        lineStyle: { color: colorSeriesB, width: 2 },
        itemStyle: { color: colorSeriesB },
        symbol: 'square',
        symbolSize: 6,
        showSymbol: true
      }
    ]
  };
}

export function accessibleSmallMarksNotRecommended(_dark: boolean): ChartOptions {
  const darkBg = '#1a2332';
  const dimText = '#4a5568';
  const dimLine = '#2d3748';

  return {
    backgroundColor: darkBg,
    legend: { bottom: 8, textStyle: { color: dimText } },
    grid: { left: 35, right: 14, top: 25, bottom: 70 },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['1', '2', '3', '4', '5', '6'],
      axisLabel: { color: dimText }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 100,
      axisLabel: { color: dimText },
      splitLine: { lineStyle: { color: dimLine } }
    },
    series: [
      {
        name: 'Series A',
        type: 'line',
        data: [28, 44, 39, 50, 68, 82],
        lineStyle: { color: '#3a4a5a', width: 1 },
        itemStyle: { color: '#3a4a5a' },
        showSymbol: false
      },
      {
        name: 'Series B',
        type: 'line',
        data: [32, 42, 36, 55, 61, 85],
        lineStyle: { color: '#4a5a6a', width: 1 },
        itemStyle: { color: '#4a5a6a' },
        showSymbol: false
      }
    ]
  };
}

export function accessibleSmallMarksRecommended(_dark: boolean): ChartOptions {
  const darkBg = '#1a2332';
  const brightText = '#FFFFFF';
  const brightLine = '#3a9fd8';

  return {
    backgroundColor: darkBg,
    legend: { bottom: 8, textStyle: { color: brightText } },
    grid: { left: 35, right: 14, top: 25, bottom: 70 },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['1', '2', '3', '4', '5', '6'],
      axisLabel: { color: brightText }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 100,
      axisLabel: { color: brightText },
      splitLine: { lineStyle: { color: '#3a4a5a' } }
    },
    series: [
      {
        name: 'Series A',
        type: 'line',
        data: [28, 44, 39, 50, 68, 82],
        lineStyle: { color: brightText, width: 2.5 },
        itemStyle: { color: brightText, borderColor: darkBg, borderWidth: 2 },
        symbol: 'circle',
        symbolSize: 8,
        showSymbol: true,
        label: { show: true, position: 'top', color: brightText, fontSize: 10 }
      },
      {
        name: 'Series B',
        type: 'line',
        data: [32, 42, 36, 55, 61, 85],
        lineStyle: { color: brightLine, width: 2.5 },
        itemStyle: { color: brightLine, borderColor: darkBg, borderWidth: 2 },
        symbol: 'square',
        symbolSize: 8,
        showSymbol: true,
        label: { show: true, position: 'bottom', color: brightLine, fontSize: 10 }
      }
    ]
  };
}

export function accessibleAlternativesNotRecommended(dark: boolean, style = axes(dark)): ChartOptions {
  return {
    backgroundColor: style.background,
    grid: { left: 35, right: 14, top: 25, bottom: 30 },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['Product A', 'Product B', 'Product C'],
      axisLabel: { show: false }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 100,
      axisLabel: { color: style.text },
      splitLine: { lineStyle: { color: style.line } }
    },
    series: [
      {
        name: 'Value',
        type: 'bar',
        data: [45, 80, 60],
        itemStyle: { color: (params) => [sky[60], fuchsia[60], sky[30]][params.dataIndex] }
      }
    ]
  };
}

export function accessibleAlternativesRecommended(dark: boolean, style = axes(dark)): ChartOptions {
  return {
    backgroundColor: style.background,
    grid: { left: 35, right: 14, top: 25, bottom: 30 },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['Product A', 'Product B', 'Product C'],
      axisLabel: { color: style.text }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 100,
      axisLabel: { color: style.text },
      splitLine: { lineStyle: { color: style.line } }
    },
    series: [
      {
        name: 'Value',
        type: 'bar',
        data: [45, 80, 60],
        itemStyle: { color: (params) => [sky[60], fuchsia[60], sky[30]][params.dataIndex] },
        label: { show: true, position: 'top', color: style.text, fontSize: 11, fontWeight: 'bold' }
      }
    ]
  };
}

export function accessibleKeyboardFocusNotRecommended(dark: boolean, style = axes(dark)): ChartOptions {
  return {
    backgroundColor: style.background,
    legend: { bottom: 8, textStyle: { color: style.text } },
    grid: { left: 35, right: 14, top: 25, bottom: 70 },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['1', '2', '3', '4', '5', '6'],
      axisLabel: { color: style.text }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 100,
      axisLabel: { color: style.text },
      splitLine: { lineStyle: { color: style.line } }
    },
    series: [
      {
        name: 'Series A',
        type: 'line',
        data: [30, 50, 60, 55, 65, 75],
        lineStyle: { color: sky[60], width: 2 },
        itemStyle: { color: sky[60] },
        symbol: 'circle',
        symbolSize: 6,
        showSymbol: true
      },
      {
        name: 'Series B',
        type: 'line',
        data: [25, 35, 45, 60, 70, 80],
        lineStyle: { color: fuchsia[60], width: 2 },
        itemStyle: { color: fuchsia[60] },
        symbol: 'circle',
        symbolSize: 6,
        showSymbol: true
      }
    ]
  };
}

export function accessibleKeyboardFocusRecommended(dark: boolean, style = axes(dark)): ChartOptions {
  return {
    backgroundColor: style.background,
    legend: { bottom: 8, textStyle: { color: style.text } },
    grid: { left: 35, right: 14, top: 25, bottom: 70 },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['1', '2', '3', '4', '5', '6'],
      axisLabel: { color: style.text }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 100,
      axisLabel: { color: style.text },
      splitLine: { lineStyle: { color: style.line } }
    },
    series: [
      {
        name: 'Series A',
        type: 'line',
        data: [30, 50, 60, 55, 65, 75],
        lineStyle: { color: sky[60], width: 2 },
        itemStyle: { color: sky[60] },
        symbol: 'circle',
        symbolSize: 6,
        showSymbol: true
      },
      {
        name: 'Series B',
        type: 'line',
        data: [25, 35, 45, 60, 70, 80],
        lineStyle: { color: fuchsia[60], width: 2 },
        itemStyle: { color: fuchsia[60] },
        symbol: 'circle',
        symbolSize: 6,
        showSymbol: true,
        emphasis: {
          itemStyle: {
            borderColor: '#000',
            borderWidth: 3
          },
          lineStyle: {
            width: 4
          }
        }
      }
    ] satisfies LineSeriesOption[]
  };
}
