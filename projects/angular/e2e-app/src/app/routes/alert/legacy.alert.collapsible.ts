import { Component, input, signal } from '@angular/core';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';

@Component({
  selector: 'app-alert-legacy-collapsible',
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  imports: [DfInsertIconDirective, NgbAlert, NgbCollapse],
  template: `
    <ngb-alert
      dfInsertAlertIcon
      [dismissible]="true"
      [class.df-alert-sm]="size() === 'sm'"
      [class.df-alert-lg]="size() === 'lg'"
    >
      <div class="df-alert-collapse-main-text">
        <span><strong>Warning!</strong> check yourself, you're not looking too good.</span>
        <button
          class="df-collapse"
          (click)="toggleCollapse()"
          [attr.aria-expanded]="!isCollapsed()"
          aria-controls="alert-collapse-example"
        >
          {{ isCollapsed() ? 'See more' : 'See less' }}
          <span
            [class.fa-chevron-down]="isCollapsed()"
            [class.fa-chevron-up]="!isCollapsed()"
            class="fa-light"
            aria-hidden="true"
          ></span>
        </button>
      </div>
      <div [ngbCollapse]="isCollapsed()" id="alert-collapse-example" class="df-alert-collapsed-text">
        Amadeus Selling Platform Connect is the next-generation booking and fullfilment for travel agencies that's
        designed to free you from technology constraints so you can put your passion to work.
      </div>
    </ngb-alert>
  `
})
export class AlertLegacyCollapsible {
  readonly isCollapsed = signal(true);
  readonly size = input<'sm' | 'md' | 'lg'>('md');

  toggleCollapse(): void {
    this.isCollapsed.update((value) => !value);
  }
}
