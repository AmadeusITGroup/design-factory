import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TokensService } from '@design-factory/df-portal-common/services/tokens';
import { categoricalChart, neutralEmphasisColor, neutralOtherChart, semanticHighlightChart } from './chart-options';
import { PaletteChartComponent } from './palette-chart';
import { PaletteWorkbenchService } from './palette-workbench.service';

@Component({
  selector: 'df-demo-dataviz-encoding-example',
  imports: [PaletteChartComponent],
  providers: [PaletteWorkbenchService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .legend-swatch {
      width: 1rem;
      height: 1rem;
    }
  `,
  template: `
    <figure class="my-4">
      <df-demo-palette-chart [options]="chart().options" [label]="chart().label" [valueUnit]="chart().unit" />
      @if (encoding() === 'neutral') {
        <ul class="list-unstyled d-flex flex-wrap justify-content-center gap-3 mb-2" aria-label="Chart legend">
          @for (item of neutralLegend(); track item.label) {
            <li class="d-flex align-items-center gap-2">
              <span
                class="legend-swatch border rounded-1"
                [style.background-color]="item.color"
                aria-hidden="true"
              ></span>
              {{ item.label }}
            </li>
          }
        </ul>
      }
      <figcaption class="figure-caption">{{ chart().caption }}</figcaption>
    </figure>
  `
})
export class DatavizEncodingExampleComponent {
  readonly encoding = input.required<'categorical' | 'sequential' | 'diverging' | 'semantic' | 'neutral'>();
  private readonly workbench = inject(PaletteWorkbenchService);
  private readonly tokens = inject(TokensService);

  protected readonly neutralLegend = computed(() => [
    { label: 'Europe (emphasis)', color: neutralEmphasisColor(this.workbench.dark()) },
    {
      label: 'Asia, Americas and Other (context)',
      color: this.tokens.getTokenValueForTheme(
        'df/color/dataVisualization/categorical/neutral/60',
        this.workbench.dark() ? 'dark' : 'light'
      ).$value
    }
  ]);

  protected readonly chart = computed(() => {
    switch (this.encoding()) {
      case 'categorical': {
        const palette = this.workbench
          .categorical()
          .slice(0, 3)
          .map((color, index) => ({ ...color, name: ['Europe', 'Asia', 'Americas'][index] }));
        return {
          caption: 'Example: compare bookings across regions using distinct colors.',
          label: 'Bookings by region, with a different color for each region',
          options: categoricalChart([0, 1, 2], palette, 'bar', this.workbench.dark(), this.workbench.chartStyle()),
          unit: ''
        };
      }
      case 'sequential':
        return {
          caption: 'Example: show occupancy from low to high with a single color ramp.',
          label: 'Occupancy by day and month using a sequential color scale',
          options: this.workbench.sequentialHeatmap(),
          unit: '%'
        };
      case 'diverging':
        return {
          caption: 'Example: show revenue variance above and below a zero baseline.',
          label: 'Revenue variance by region and quarter, centered on zero',
          options: this.workbench.divergingHeatmap(),
          unit: '%'
        };
      case 'semantic':
        return {
          caption: 'Example: highlight the day below the service-level target with a labeled status color.',
          label: 'Daily service level with Friday highlighted and labeled below the 90 percent SLA target',
          options: semanticHighlightChart(
            this.workbench.dark(),
            this.tokens.getTokenValueForTheme(
              'df/color/dataVisualization/semantic/negative/60',
              this.workbench.dark() ? 'dark' : 'light'
            ).$value,
            'bottom'
          ),
          unit: '%'
        };
      case 'neutral':
        return {
          caption: 'Example: emphasize Europe in blue and keep the other regions visible in neutral gray.',
          label: 'Bookings by region with Europe emphasized in blue and Asia, Americas, and Other in neutral gray',
          options: neutralOtherChart(this.workbench.dark(), this.neutralLegend()[1].color),
          unit: ''
        };
    }
  });
}
