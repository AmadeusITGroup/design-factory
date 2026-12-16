import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { DfBadge } from '@design-factory/angular/badge';
import { PaletteChartComponent } from './palette-chart';
import { PaletteWorkbenchService } from './palette-workbench.service';
import {
  accessibleCategoryDistinguishabilityNotRecommended,
  accessibleCategoryDistinguishabilityRecommended,
  accessibleSmallMarksNotRecommended,
  accessibleSmallMarksRecommended,
  accessibleAlternativesNotRecommended,
  accessibleAlternativesRecommended,
  accessibleKeyboardFocusNotRecommended,
  accessibleKeyboardFocusRecommended
} from './chart-options';

@Component({
  selector: 'df-demo-accessible-chart-design',
  imports: [DfBadge, PaletteChartComponent],
  providers: [PaletteWorkbenchService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2 id="category-distinguishability">Category distinguishability</h2>
      <p>
        Data series must remain distinguishable when viewed in different themes, at different sizes, or by people with
        varying visual abilities. Use multiple visual cues such as color, marker shape, line style, or direct labeling
        instead of relying on color alone.
      </p>

      <div class="row g-3 mb-4">
        <div class="col-md-6">
          <div class="mb-5">
            <df-badge type="danger">NOT RECOMMENDED</df-badge>
          </div>
          <figure class="figure w-100">
            <df-demo-palette-chart
              [options]="categoryNotRecommended()"
              label="Chart with only color differentiation (not recommended)"
            />
          </figure>
        </div>

        <div class="col-md-6">
          <div class="mb-5">
            <df-badge type="success">RECOMMENDED</df-badge>
          </div>
          <figure class="figure w-100">
            <df-demo-palette-chart
              [options]="categoryRecommended()"
              label="Chart with multiple visual cues (recommended)"
            />
          </figure>
        </div>
      </div>

      <h2 id="small-marks-boundaries" class="mt-5">Small marks and chart boundaries</h2>
      <p>
        The smallest visual elements are often the first to lose legibility. Verify markers, thin lines, labels, and
        chart edges against their actual backgrounds to ensure they remain visible and understandable in all supported
        themes.
      </p>

      <div class="row g-3">
        <div class="col-md-6">
          <div class="mb-5">
            <df-badge type="danger">NOT RECOMMENDED</df-badge>
          </div>
          <figure class="figure w-100">
            <df-demo-palette-chart
              [options]="marksNotRecommended()"
              label="Chart with thin lines and small marks (not recommended)"
            />
          </figure>
        </div>

        <div class="col-md-6">
          <div class="mb-5">
            <df-badge type="success">RECOMMENDED</df-badge>
          </div>
          <figure class="figure w-100">
            <df-demo-palette-chart
              [options]="marksRecommended()"
              label="Chart with adequate line weight and direct labels (recommended)"
            />
          </figure>
        </div>
      </div>

      <h2 id="alternatives-beyond-visual-encoding" class="mt-5">Alternatives beyond visual encoding</h2>
      <p>
        Charts should not be the only way to access information. Provide labels, summaries, tooltips, tables, or other
        accessible alternatives so users can understand the data without depending on color, shape, or visual
        interpretation alone.
      </p>

      <div class="row g-3 mb-4">
        <div class="col-md-6">
          <div class="mb-5">
            <df-badge type="danger">NOT RECOMMENDED</df-badge>
          </div>
          <figure class="figure w-100">
            <df-demo-palette-chart
              [options]="alternativesNotRecommended()"
              label="Bar chart without labels or summary (not recommended)"
            />
          </figure>
        </div>

        <div class="col-md-6">
          <div class="mb-5">
            <df-badge type="success">RECOMMENDED</df-badge>
          </div>
          <figure class="figure w-100">
            <df-demo-palette-chart
              [options]="alternativesRecommended()"
              label="Bar chart with direct labels and summary table (recommended)"
            />
          </figure>
          <div class="summary-table mt-3">
            <div class="summary-title">SUMMARY</div>
            <div class="summary-text">Product B achieved the highest value.</div>
            <table class="table table-sm mt-2">
              <thead>
                <tr>
                  <th>Category</th>
                  <th class="text-end">Value</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Product A</td>
                  <td class="text-end">45</td>
                </tr>
                <tr>
                  <td>Product B</td>
                  <td class="text-end">80</td>
                </tr>
                <tr>
                  <td>Product C</td>
                  <td class="text-end">60</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- <h2 id="keyboard-focus-visibility" class="mt-5">Keyboard focus visibility</h2>
      <p>
        Interactive chart elements such as data points, bars, legends, filters, or controls must display a visible focus
        indicator when navigated using a keyboard.
      </p>

      <div class="row g-3">
        <div class="col-md-6">
          <div class="mb-5">
            <df-badge type="danger">NOT RECOMMENDED</df-badge>
          </div>
          <figure class="figure w-100">
            <df-demo-palette-chart
              [options]="keyboardFocusNotRecommended()"
              label="Line chart without focus indicator (not recommended)"
            />
          </figure>
        </div>

        <div class="col-md-6">
          <div class="mb-5">
            <df-badge type="success">RECOMMENDED</df-badge>
          </div>
          <figure class="figure w-100">
            <df-demo-palette-chart
              [options]="keyboardFocusRecommended()"
              label="Line chart with visible focus indicator (recommended)"
            />
          </figure>
        </div>
      </div> -->
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .figure {
      margin: 0;
    }
    .col-md-6 {
      padding: 1rem;
      background-color: var(--color-neutral-100, #f5f5f5);
      border-radius: 4px;
    }
    .summary-table {
      padding: 1rem;
      background-color: var(--color-neutral-100, #f5f5f5);
      border-radius: 4px;
      border-top: 1px solid #e0e0e0;
    }
    .summary-title {
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      color: #666;
      margin-bottom: 0.5rem;
    }
    .summary-text {
      font-weight: 500;
      margin-bottom: 1rem;
    }
    .table {
      margin-bottom: 0;
    }
  `
})
export class AccessibleChartDesignComponent {
  private readonly workbench = inject(PaletteWorkbenchService);
  private readonly dark = computed(() => this.workbench.dark());

  protected readonly categoryNotRecommended = computed(() =>
    accessibleCategoryDistinguishabilityNotRecommended(this.dark())
  );

  protected readonly categoryRecommended = computed(() => accessibleCategoryDistinguishabilityRecommended(this.dark()));

  protected readonly marksNotRecommended = computed(() => accessibleSmallMarksNotRecommended(this.dark()));

  protected readonly marksRecommended = computed(() => accessibleSmallMarksRecommended(this.dark()));

  protected readonly alternativesNotRecommended = computed(() => accessibleAlternativesNotRecommended(this.dark()));

  protected readonly alternativesRecommended = computed(() => accessibleAlternativesRecommended(this.dark()));

  protected readonly keyboardFocusNotRecommended = computed(() => accessibleKeyboardFocusNotRecommended(this.dark()));

  protected readonly keyboardFocusRecommended = computed(() => accessibleKeyboardFocusRecommended(this.dark()));
}
