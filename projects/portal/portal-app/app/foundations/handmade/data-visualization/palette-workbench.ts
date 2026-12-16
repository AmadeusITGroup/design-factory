import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  Injector,
  input,
  signal
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DfAlert, DfAlertTitle, DfAlertDetails } from '@design-factory/angular/alert';
import { DfButton, DfIconButton } from '@design-factory/angular/button';
import {
  DfAccordion,
  DfAccordionItem,
  DfAccordionItemBody,
  DfAccordionItemTitle
} from '@design-factory/angular/accordion';
import { DfIcon } from '@design-factory/angular/icon';
import { MdCol2Component } from '@design-factory/df-portal-common/tags/df-md-col-2';
import { MdDosComponent } from '@design-factory/df-portal-common/tags/df-md-dos';
import { MdDontsComponent } from '@design-factory/df-portal-common/tags/df-md-donts';
import { PaletteWorkbenchService } from './palette-workbench.service';
import { PaletteChartComponent } from './palette-chart';
import { divergingBubble, divergingHeatmap, sequentialBubble, sequentialHeatmap } from './chart-options';
import { DfdTokenExampleComponent } from '../tokens/shared/token-example.component';

@Component({
  selector: 'df-demo-palette-workbench',
  templateUrl: './palette-workbench.html',
  styleUrls: ['./palette-workbench.scss', './palette-examples.scss'],
  imports: [
    FormsModule,
    DfAlert,
    DfAlertTitle,
    DfButton,
    DfIconButton,
    DfAccordion,
    DfAccordionItem,
    DfAccordionItemBody,
    DfAccordionItemTitle,
    DfIcon,
    MdCol2Component,
    MdDosComponent,
    MdDontsComponent,
    PaletteChartComponent,
    DfAlertDetails,
    DfdTokenExampleComponent
  ],
  providers: [PaletteWorkbenchService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'd-block' }
})
export class DfdPaletteWorkbench {
  readonly section = input.required<'palettes' | 'accessibility' | 'builder'>();
  private readonly injector = inject(Injector);
  protected readonly workbench = inject(PaletteWorkbenchService);
  protected readonly sequentialType = signal<'heatmap' | 'bubble'>('heatmap');
  protected readonly divergingType = signal<'bubble' | 'heatmap'>('bubble');
  protected moveColor(position: number, direction: -1 | 1, group: HTMLElement): void {
    if (this.workbench.moveColor(position, direction)) {
      const target = position + direction;
      const focusUp = target === this.workbench.custom().length - 1 || (target > 0 && direction === -1);
      afterNextRender(
        () =>
          group
            .querySelectorAll('.custom-palette-item')
            .item(target)
            ?.querySelector<HTMLButtonElement>(focusUp ? '.move-up' : '.move-down')
            ?.focus({ preventScroll: true }),
        { injector: this.injector }
      );
    }
  }
  protected readonly sequentialExample = computed(() => {
    const colors = this.workbench.activeSequential().steps.map((step) => step.hex);
    return this.sequentialType() === 'heatmap' ? sequentialHeatmap(colors, false) : sequentialBubble(colors, false);
  });
  protected readonly divergingExample = computed(() => {
    const colors = this.workbench.activeDiverging().steps.map((step) => step.hex);
    return this.divergingType() === 'bubble' ? divergingBubble(false, colors) : divergingHeatmap(false, colors);
  });
}
