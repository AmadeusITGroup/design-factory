import { Component, computed, input } from '@angular/core';
import { stockTrend, stockTrendDays, stockTrendThreshold, type UiShellTrendSeries } from './data';

const width = 860;
const height = 200;
const top = 8;
const right = width - 8;
const bottom = height - 32;
const left = 40;
const maxValue = 320;
const ticks = [0, 80, 160, 240, 320];

const y = (value: number) => bottom - (value / maxValue) * (bottom - top);

/**
 * Placeholder line chart rendered as a static SVG: Design Factory doesn't provide a chart component.
 * Replace it with the charting library of your choice.
 */
@Component({
  selector: 'df-demo-ui-shell-stock-trend-chart',
  styles: `
    :host {
      display: block;
    }

    .grid {
      stroke: var(--df-color-inert-neutral-main-border);
    }

    .threshold {
      color: var(--df-color-danger-main-default-background);
    }

    text {
      fill: var(--df-color-neutral-alt-default-foreground);
      font-size: 12px;
    }

    .threshold text {
      fill: currentColor;
    }

    .legend-marker {
      width: 0.5rem;
      height: 0.5rem;
      background-color: currentColor;
    }
  `,
  template: `
    <svg class="w-100 h-auto" [attr.viewBox]="viewBox" role="img" [attr.aria-label]="ariaLabel()">
      @for (tick of ticks; track tick) {
        <line class="grid" [attr.x1]="left" [attr.y1]="y(tick)" [attr.x2]="right" [attr.y2]="y(tick)" />
        <text [attr.x]="left - 8" [attr.y]="y(tick)" text-anchor="end" dominant-baseline="middle">{{ tick }}</text>
      }
      @for (day of days(); track day; let index = $index) {
        <text [attr.x]="x(index)" [attr.y]="height - 8" text-anchor="middle">{{ day }}</text>
      }
      <g class="threshold">
        <line
          [attr.x1]="left"
          [attr.y1]="y(threshold())"
          [attr.x2]="right"
          [attr.y2]="y(threshold())"
          stroke="currentColor"
          stroke-dasharray="4 4"
        />
        <text [attr.x]="right" [attr.y]="y(threshold()) - 6" text-anchor="end">Min threshold</text>
      </g>
      @for (line of lines(); track line.label) {
        <g [style.color]="line.color">
          <polyline
            [attr.points]="line.points"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linejoin="round"
          />
          @for (point of line.coordinates; track $index) {
            <circle [attr.cx]="point.x" [attr.cy]="point.y" r="3" fill="currentColor" />
          }
        </g>
      }
    </svg>
    <ul class="list-unstyled d-flex flex-wrap justify-content-center gap-4 small mb-0 mt-2" aria-hidden="true">
      @for (line of lines(); track line.label) {
        <li class="d-flex align-items-center gap-2">
          <span class="legend-marker rounded-circle" [style.color]="line.color"></span>
          {{ line.label }}
        </li>
      }
    </ul>
  `
})
export class UiShellStockTrendChart {
  readonly days = input(stockTrendDays);
  readonly series = input<UiShellTrendSeries[]>(stockTrend);
  readonly threshold = input(stockTrendThreshold);
  readonly ariaLabel = input('Units remaining per day for bananas, cherries and apples over the last 7 days');

  protected readonly left = left;
  protected readonly right = right;
  protected readonly height = height;
  protected readonly ticks = ticks;
  protected readonly viewBox = `0 0 ${width} ${height}`;
  protected readonly y = y;

  protected x(index: number) {
    return left + 16 + index * ((right - left - 32) / Math.max(this.days().length - 1, 1));
  }

  protected readonly lines = computed(() =>
    this.series().map((series) => {
      const coordinates = series.values.map((value, index) => ({ x: this.x(index), y: y(value) }));
      return {
        label: series.label,
        color: `var(--df-color-${series.tone}-main-default-background)`,
        coordinates,
        points: coordinates.map((point) => `${point.x},${point.y}`).join(' ')
      };
    })
  );
}
