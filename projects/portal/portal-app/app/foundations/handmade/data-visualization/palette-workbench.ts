import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DfAlert, DfAlertTitle, DfAlertDetails } from '@design-factory/angular/alert';
import { DfButton } from '@design-factory/angular/button';
import { DfIcon } from '@design-factory/angular/icon';
import { MdCol2Component } from '@design-factory/df-portal-common/tags/df-md-col-2';
import { MdDosComponent } from '@design-factory/df-portal-common/tags/df-md-dos';
import { MdDontsComponent } from '@design-factory/df-portal-common/tags/df-md-donts';
import { PaletteWorkbenchService } from './palette-workbench.service';
import { PaletteChartComponent } from './palette-chart';
import { divergingBubble, divergingHeatmap, sequentialBubble, sequentialHeatmap } from './chart-options';

@Component({
  selector: 'df-demo-palette-workbench',
  templateUrl: './palette-workbench.html',
  styleUrls: ['./palette-workbench.scss', './palette-examples.scss'],
  imports: [
    FormsModule,
    DfAlert,
    DfAlertTitle,
    DfButton,
    DfIcon,
    MdCol2Component,
    MdDosComponent,
    MdDontsComponent,
    PaletteChartComponent,
    DfAlertDetails
  ],
  providers: [PaletteWorkbenchService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'd-block' }
})
export class DfdPaletteWorkbench {
  readonly section = input.required<'palettes' | 'accessibility' | 'builder'>();
  protected readonly workbench = inject(PaletteWorkbenchService);
  protected readonly sequentialType = signal<'heatmap' | 'bubble'>('heatmap');
  protected readonly divergingType = signal<'bubble' | 'heatmap'>('bubble');
  protected readonly sequentialExample = computed(() => {
    const colors = this.workbench.activeSequential().steps.map((step) => step.hex);
    return this.sequentialType() === 'heatmap' ? sequentialHeatmap(colors, false) : sequentialBubble(colors, false);
  });
  protected readonly divergingExample = computed(() => {
    const colors = this.workbench.activeDiverging().steps.map((step) => step.hex);
    return this.divergingType() === 'bubble' ? divergingBubble(false, colors) : divergingHeatmap(false, colors);
  });
}
