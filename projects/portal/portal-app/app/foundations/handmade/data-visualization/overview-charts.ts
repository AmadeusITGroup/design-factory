import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { categoricalChart } from './chart-options';
import { PaletteChartComponent } from './palette-chart';
import { PaletteWorkbenchService } from './palette-workbench.service';

@Component({
  selector: 'df-demo-dataviz-overview-charts',
  imports: [PaletteChartComponent],
  providers: [PaletteWorkbenchService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="row g-4">
      @for (chart of charts(); track chart.label) {
        <div class="col-12 col-md-4">
          <h3>{{ chart.label }}</h3>
          <df-demo-palette-chart [options]="chart.options" [label]="chart.label" />
        </div>
      }
    </div>
  `
})
export class DatavizOverviewChartsComponent {
  private readonly workbench = inject(PaletteWorkbenchService);
  protected readonly charts = computed(() => {
    const palette = this.workbench
      .categorical()
      .slice(0, 3)
      .map((color, index) => ({ ...color, name: ['Europe', 'Asia', 'Americas'][index] }));
    const dark = this.workbench.dark();
    const style = this.workbench.chartStyle();
    const indices = [0, 1, 2];
    return [
      { label: 'Pie chart', options: categoricalChart(indices, palette, 'pie', dark, style) },
      { label: 'Bar chart', options: categoricalChart(indices, palette, 'bar', dark, style) },
      { label: 'Area chart', options: categoricalChart(indices, palette, 'area', dark, style) }
    ];
  });
}
