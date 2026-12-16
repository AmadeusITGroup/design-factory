import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';
import { TokensService } from '@design-factory/df-portal-common/services/tokens';
import { ToastService } from '@design-factory/df-portal-common/services/toast';
import { PaletteChartComponent } from './palette-chart';
import { neutralOtherChart, semanticBarChart, semanticHighlightChart, semanticTrendChart } from './chart-options';
import { DfdTokenExampleComponent } from '../tokens/shared/token-example.component';

const semanticColors = [
  { meaning: 'Positive or success', colorway: 'Forest', family: 'positive', shades: [30, 60, 80] },
  { meaning: 'Warning', colorway: 'Pumpkin', family: 'warning', shades: [30, 60, 80] },
  { meaning: 'Negative or critical', colorway: 'Crimson', family: 'negative', shades: [30, 60, 80] },
  { meaning: 'Attention', colorway: 'Canary', family: 'attention', shades: [30, 60, 80] }
];

const semanticTokenRows = semanticColors.flatMap((color) =>
  color.shades.map((shade) => ({
    meaning: color.meaning,
    colorway: color.colorway,
    figmaToken: `df/color/dataVisualization/semantic/${color.family}/${shade}`,
    cssVariable: `--df-color-dataVisualization-semantic-${color.family}-${shade}`
  }))
);

const neutralColors = [
  {
    meaning: 'Other / less important data',
    colorway: 'Cloud',
    figmaToken: 'df/color/dataVisualization/categorical/neutral/60',
    cssVariable: '--df-color-dataVisualization-categorical-neutral-60'
  },
  {
    meaning: 'Supporting information',
    colorway: 'Cloud',
    figmaToken: 'df/color/dataVisualization/categorical/neutral/30',
    cssVariable: '--df-color-dataVisualization-categorical-neutral-30'
  },
  {
    meaning: 'Background only',
    colorway: 'Cloud',
    figmaToken: 'df/color/dataVisualization/categorical/neutral/10',
    cssVariable: '--df-color-dataVisualization-categorical-neutral-10'
  }
];
const colorTokens = [
  ...semanticTokenRows.map((color) => ({ ...color, group: color.meaning })),
  ...neutralColors.map((color) => ({ ...color, group: 'Neutral' }))
];

function tokenForTheme(tokens: TokensService, path: string, theme: 'light' | 'dark'): string {
  const value = tokens.getTokenValueForTheme(path, theme).$value;
  if (!value) throw new Error(`Missing DF data visualization token: ${path}`);
  return value;
}

function lightToken(tokens: TokensService, path: string): string {
  return tokenForTheme(tokens, path, 'light');
}

async function copyToken(toast: ToastService, token: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(token);
  } catch {
    toast.addToast('Could not copy the color value', 'danger');
    return;
  }
  toast.addToast(`Copied ${token}`, 'success');
}

@Component({
  selector: 'df-demo-semantic-colors',
  template: `
    <h3>Semantic example</h3>
    <div class="example-panel">
      <div class="example-controls">
        <label>
          Chart type
          <select
            class="form-select"
            aria-label="Semantic chart type"
            [ngModel]="selectedExample()"
            (ngModelChange)="selectedExample.set($event)"
          >
            @for (example of examples; track example.name; let index = $index) {
              <option [ngValue]="index">{{ example.name }} ({{ example.chartType }})</option>
            }
          </select>
        </label>
        <label>
          Palette
          <select
            class="form-select"
            aria-label="Semantic palette"
            [ngModel]="selectedShade()"
            (ngModelChange)="selectedShade.set($event)"
          >
            @for (shade of shades; track shade) {
              <option [ngValue]="shade">Negative {{ shade }}</option>
            }
          </select>
        </label>
        <div>
          <p>Select the color to copy its token.</p>
          <button
            type="button"
            class="example-swatch"
            [style.background-color]="semanticColor()"
            [attr.aria-label]="'Copy ' + selectedToken()"
            [title]="selectedToken()"
            (click)="copy(selectedToken())"
          ></button>
        </div>
      </div>
      <div class="example-chart">
        <p>{{ examples[selectedExample()].description }}</p>
        <df-demo-palette-chart
          [options]="examples[selectedExample()].options()"
          [label]="examples[selectedExample()].label"
        />
      </div>
    </div>
  `,
  styleUrl: './palette-examples.scss',
  imports: [FormsModule, PaletteChartComponent],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SemanticColorsComponent {
  private readonly tokens = inject(TokensService);
  private readonly toastService = inject(ToastService);
  protected readonly selectedExample = signal(0);
  protected readonly selectedShade = signal(60);
  protected readonly shades = [30, 60, 80];
  protected readonly selectedToken = computed(
    () => `--df-color-dataVisualization-semantic-negative-${this.selectedShade()}`
  );
  protected readonly semanticColor = computed(() =>
    lightToken(this.tokens, `df/color/dataVisualization/semantic/negative/${this.selectedShade()}`)
  );
  protected copy(token: string): Promise<void> {
    return copyToken(this.toastService, token);
  }
  protected readonly examples = [
    {
      name: 'Service level',
      chartType: 'line',
      description: 'The red marker identifies the single day that fell below the published SLA target.',
      label:
        'Daily service level with Friday highlighted in semantic red because it fell below the SLA target of 90 percent',
      options: computed(() => semanticHighlightChart(false, this.semanticColor()))
    },
    {
      name: 'Bookings',
      chartType: 'bar',
      description:
        'Ordinary monthly booking changes use categorical blue; the negative change is highlighted in semantic red.',
      label: 'Monthly booking changes with the negative result highlighted in semantic red',
      options: computed(() => semanticBarChart(false, this.semanticColor()))
    },
    {
      name: 'Travel',
      chartType: 'line',
      description: 'Travel measures use categorical colors; semantic red identifies the below-target arrivals series.',
      label: 'Travel measure trends with below-target arrivals highlighted in semantic red',
      options: computed(() => semanticTrendChart(false, this.semanticColor()))
    }
  ];
}

@Component({
  selector: 'df-demo-semantic-neutral-tokens',
  template: `
    <div class="d-flex flex-column gap-4 my-4">
      @for (group of groups; track group.name) {
        <df-accordion itemHeadingLevel="3">
          <df-accordion-item>
            <ng-template dfAccordionItemTitle>{{ group.name }}</ng-template>
            <ng-template dfAccordionItemBody>
              <div class="row g-3">
                @for (color of group.colors; track color.cssVariable) {
                  <div class="col-xxl-6 col-12">
                    @if (group.name === 'Neutral') {
                      <div>{{ color.meaning }}</div>
                    }
                    <df-demo-token-example
                      [path]="color.figmaToken"
                      [value]="color.light"
                      [darkValue]="color.dark"
                      type="color"
                    />
                  </div>
                }
              </div>
            </ng-template>
          </df-accordion-item>
        </df-accordion>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  imports: [DfdTokenExampleComponent, DfAccordion, DfAccordionItem, DfAccordionItemBody, DfAccordionItemTitle],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SemanticNeutralTokensComponent {
  private readonly tokens = inject(TokensService);
  protected readonly groups = [...new Set(colorTokens.map((color) => color.group))].map((name) => ({
    name,
    colors: colorTokens
      .filter((color) => color.group === name)
      .map((color) => ({
        ...color,
        light: tokenForTheme(this.tokens, color.figmaToken, 'light'),
        dark: tokenForTheme(this.tokens, color.figmaToken, 'dark')
      }))
  }));
}

@Component({
  selector: 'df-demo-neutral-colors',
  template: `
    <h3>Neutral example</h3>
    <div class="example-panel">
      <div class="example-controls">
        <label>
          Chart type
          <select
            class="form-select"
            aria-label="Neutral chart type"
            [ngModel]="chartType()"
            (ngModelChange)="chartType.set($event)"
          >
            <option value="bar">Bar</option>
            <option value="pie">Pie</option>
          </select>
        </label>
        <label>
          Palette
          <select
            class="form-select"
            aria-label="Neutral palette"
            [ngModel]="selectedShade()"
            (ngModelChange)="selectedShade.set($event)"
          >
            <option [ngValue]="60">Neutral 60</option>
            <option [ngValue]="30">Neutral 30</option>
          </select>
        </label>
        <div>
          <p>Select the color to copy its token.</p>
          <button
            type="button"
            class="example-swatch"
            [style.background-color]="neutralColor()"
            [attr.aria-label]="'Copy ' + selectedToken()"
            [title]="selectedToken()"
            (click)="copy(selectedToken())"
          ></button>
        </div>
      </div>
      <df-demo-palette-chart
        [options]="chartOptions()"
        label="Routes by region, with less prominent categories including Other shown in neutral gray"
      />
    </div>
  `,
  styleUrl: './palette-examples.scss',
  imports: [FormsModule, PaletteChartComponent],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NeutralColorsComponent {
  private readonly tokens = inject(TokensService);
  private readonly toastService = inject(ToastService);
  protected readonly chartType = signal<'bar' | 'pie'>('bar');
  protected readonly selectedShade = signal(60);
  protected readonly selectedToken = computed(
    () => `--df-color-dataVisualization-categorical-neutral-${this.selectedShade()}`
  );
  protected readonly neutralColor = computed(() =>
    lightToken(this.tokens, `df/color/dataVisualization/categorical/neutral/${this.selectedShade()}`)
  );
  protected readonly chartOptions = computed(() => neutralOtherChart(false, this.neutralColor(), this.chartType()));
  protected copy(token: string): Promise<void> {
    return copyToken(this.toastService, token);
  }
}
