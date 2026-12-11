import { DfRadio, DfRadioGroup } from '@design-factory/angular/radio';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-loop-index-checked-radio',
  template: `
    <!-- TODO(df-migration radio.review): This radio group was migrated automatically. Verify behavior, labeling, and visual appearance. -->
    <!-- TODO(df-migration radio.missing-accessible-name): [human] This migrated radio group has no df-label yet. Add an accessible name with df-label, aria-label, or aria-labelledby. -->
    <df-radio-group [value]="selectedIndex()" (valueChange)="selectSegment($event)">
    <div class="segments">
      @for (segment of segments; track index; let index = $index) {
        <div class="row segment-row">
            <df-radio [value]="index">{{ segment.label }}</df-radio>
        </div>
      }
    </div>
    </df-radio-group>
  `,
  imports: [DfRadio, DfRadioGroup]
})
export class LoopIndexCheckedRadioComponent {
  segments = [{ label: 'Segment A' }, { label: 'Segment B' }];
  selectedIndex = signal(0);

  selectSegment(index: number) {
    this.selectedIndex.set(index);
  }
}
