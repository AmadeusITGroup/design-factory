import { Component, computed, input } from '@angular/core';
import { NgbInputDatepicker } from '@ng-bootstrap/ng-bootstrap/datepicker';

const vertical = 'top top-start top-end bottom bottom-start bottom-end';
const horizontal = 'end end-bottom end-top start start-bottom start-top';

// ng-bootstrap has no `vertical`/`horizontal` shortcuts and its `auto` order differs, so map them to equivalent lists
const shortcuts: Record<string, string> = { vertical, horizontal, auto: `${vertical} ${horizontal}` };

@Component({
  imports: [NgbInputDatepicker],
  template: `
    <div
      style="display: flex; height: 100dvh; padding: 16px; box-sizing: border-box"
      [style.justify-content]="anchor() === 'start' ? 'flex-start' : 'center'"
      [style.align-items]="anchor() === 'bottom' ? 'flex-end' : anchor() === 'start' ? 'center' : 'flex-start'"
    >
      <input
        id="datepicker-positioning"
        class="form-control"
        style="width: 12rem"
        aria-label="Date to pick"
        ngbDatepicker
        #dp="ngbDatepicker"
        [placement]="ngbPlacement()"
        [container]="container()"
        [startDate]="{ year: 2024, month: 4 }"
        navigation="arrows"
        outsideDays="collapsed"
        [showWeekNumbers]="false"
        (click)="dp.open()"
      />
    </div>
  `
})
export class LegacyDatepickerPositioning {
  readonly placement = input<string>();
  readonly container = input<'body' | null>(null);
  readonly anchor = input<'top' | 'bottom' | 'start'>('top');

  protected readonly ngbPlacement = computed(() => {
    const placement = this.placement();
    return placement ? (shortcuts[placement] ?? placement) : 'bottom-start bottom-end top-start top-end';
  });
}
