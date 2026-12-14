import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  viewChild
} from '@angular/core';
import * as echarts from 'echarts/core';
import { BarChart, HeatmapChart, LineChart, PieChart, ScatterChart } from 'echarts/charts';
import { CanvasRenderer } from 'echarts/renderers';
import {
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  TooltipComponent,
  VisualMapComponent
} from 'echarts/components';
import type { EChartsOption } from 'echarts';

echarts.use([
  BarChart,
  HeatmapChart,
  LineChart,
  PieChart,
  ScatterChart,
  CanvasRenderer,
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  TooltipComponent,
  VisualMapComponent
]);

let nextPaletteChartId = 0;

@Component({
  selector: 'df-demo-palette-chart',
  template: `
    <div #canvas role="img" [attr.aria-label]="label()" [attr.aria-describedby]="dataId"></div>
    <table class="visually-hidden" [id]="dataId">
      <caption>
        {{
          label()
        }}
        data
      </caption>
      <thead>
        <tr>
          <th scope="col">Series</th>
          <th scope="col">Item</th>
          <th scope="col">Value</th>
        </tr>
      </thead>
      <tbody>
        @if (dataRows().length) {
          @for (row of dataRows(); track $index) {
            <tr>
              <td>{{ row.series }}</td>
              <th scope="row">{{ row.label }}</th>
              <td>{{ row.value }}</td>
            </tr>
          }
        } @else {
          <tr>
            <td colspan="3">No chart data is available.</td>
          </tr>
        }
      </tbody>
    </table>
  `,
  styles: ':host { display: block; min-width: 0; } div { height: 340px; width: 100%; }',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PaletteChartComponent {
  readonly options = input.required<EChartsOption>();
  readonly label = input.required<string>();
  readonly valueUnit = input('');
  readonly dataId = `palette-chart-data-${++nextPaletteChartId}`;
  readonly dataRows = computed(() => chartDataRows(this.options(), this.valueUnit()));
  private readonly canvas = viewChild.required<ElementRef<HTMLDivElement>>('canvas');
  private chart?: echarts.EChartsType;

  constructor() {
    const destroyRef = inject(DestroyRef);
    effect(() => {
      const options = this.options();
      this.chart?.setOption(options, true);
    });
    afterNextRender(() => {
      this.chart = echarts.init(this.canvas().nativeElement);
      this.chart.setOption(this.options());
      const observer = new ResizeObserver(() => this.chart?.resize());
      observer.observe(this.canvas().nativeElement);
      destroyRef.onDestroy(() => {
        observer.disconnect();
        this.chart?.dispose();
      });
    });
  }
}

type AccessibleAxis = { data?: unknown[]; name?: string };
type AccessibleSeries = {
  id?: string | number;
  data?: unknown[];
  name?: string;
  type?: string;
  markLine?: { data?: { name?: string; xAxis?: unknown; yAxis?: unknown }[] };
};
type AccessibleOptions = {
  series?: AccessibleSeries | AccessibleSeries[];
  xAxis?: AccessibleAxis | AccessibleAxis[];
  yAxis?: AccessibleAxis | AccessibleAxis[];
};

function chartValueText(value: unknown): string {
  if (typeof value === 'string' || typeof value === 'number') return `${value}`;
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (Array.isArray(value)) return value.map(chartValueText).join(', ');
  return value == null ? 'no value' : 'complex data';
}

export interface ChartDataRow {
  series: string;
  label: string;
  value: string;
}

export function chartDataRows(options: EChartsOption, valueUnit: string): ChartDataRow[] {
  const chart = options as unknown as AccessibleOptions;
  const xAxis = Array.isArray(chart.xAxis) ? chart.xAxis[0] : chart.xAxis;
  const yAxis = Array.isArray(chart.yAxis) ? chart.yAxis[0] : chart.yAxis;
  const xCategories = xAxis?.data ?? [];
  const yCategories = yAxis?.data ?? [];
  const series = Array.isArray(chart.series) ? chart.series : chart.series ? [chart.series] : [];
  const rows = series.flatMap((item, seriesIndex) => {
    if (typeof item.id === 'string' && item.id.startsWith('palette-line-halo-')) return [];
    const values = item.data ?? [];
    const seriesName = item.name ?? `Series ${seriesIndex + 1}`;
    return values.map((entry, pointIndex): ChartDataRow => {
      const record =
        typeof entry === 'object' && entry !== null && !Array.isArray(entry)
          ? (entry as Record<string, unknown>)
          : null;
      const value = record ? record['value'] : entry;
      const name = typeof record?.['name'] === 'string' ? record['name'] : undefined;

      if (item.type === 'heatmap' && Array.isArray(value)) {
        const x = chartValueText(xCategories[Number(value[0])] ?? value[0]);
        const y = chartValueText(yCategories[Number(value[1])] ?? value[1]);
        return {
          series: seriesName,
          label: `${y} / ${x}`,
          value: `${chartValueText(value[2])}${valueUnit}`
        };
      }
      if (item.type === 'scatter' && Array.isArray(value)) {
        const pointName = name ?? `Point ${pointIndex + 1}`;
        const coordinates = `${xAxis?.name ?? 'x'} ${chartValueText(value[0])}, ${yAxis?.name ?? 'y'} ${chartValueText(value[1])}`;
        const measure = value.length > 3 ? `, measure ${chartValueText(value[3])}` : '';
        return { series: seriesName, label: pointName, value: `${coordinates}${measure}` };
      }
      if (Array.isArray(value)) {
        return {
          series: seriesName,
          label: name ?? `Point ${pointIndex + 1}`,
          value: value.map(chartValueText).join(', ')
        };
      }

      const categoryValue = name ?? xCategories[pointIndex];
      const category = categoryValue === undefined ? `Item ${pointIndex + 1}` : chartValueText(categoryValue);
      return { series: seriesName, label: category, value: chartValueText(value) };
    });
  });
  const references = series.flatMap((item) =>
    (item.markLine?.data ?? []).map((reference) => {
      const axis = reference.yAxis !== undefined ? 'y' : 'x';
      const value = reference.yAxis !== undefined ? reference.yAxis : reference.xAxis;
      return {
        series: 'Reference',
        label: reference.name ?? 'Reference',
        value: `${axis} ${chartValueText(value)}`
      };
    })
  );

  return [...rows, ...references];
}
