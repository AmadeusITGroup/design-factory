import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-loop-index-checked-radio',
  template: `
    <div class="segments">
      @for (segment of segments; track index; let index = $index) {
        <div class="row segment-row">
          <div class="form-check">
            <input
              class="form-check-input"
              type="radio"
              [checked]="index === selectedIndex()"
              (click)="selectSegment(index)"
            />
            <label class="form-check-label">{{ segment.label }}</label>
          </div>
        </div>
      }
    </div>
  `,
  imports: []
})
export class LoopIndexCheckedRadioComponent {
  segments = [{ label: 'Segment A' }, { label: 'Segment B' }];
  selectedIndex = signal(0);

  selectSegment(index: number) {
    this.selectedIndex.set(index);
  }
}
