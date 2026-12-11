import { NgTemplateOutlet } from '@angular/common';
import { booleanAttribute, Component, inject, input, signal, ViewEncapsulation } from '@angular/core';
import { DfAlert, DfAlertDetails, DfAlertTitle, DfAlertType } from '@design-factory/angular/alert';
import { MdLayoutHeaderComponent } from './df-md-layout-header';

@Component({
  selector: 'df-md-alert',
  template: `
    <ng-template #content>
      <ng-content />
    </ng-template>
    @if (!isClosed()) {
      <df-alert class="mb-5" [dismissible]="dismissible()" [type]="type()" (closed)="close()">
        @if (title()) {
          <df-alert-title>{{ title() }}</df-alert-title>
        } @else {
          <ng-container [ngTemplateOutlet]="content" />
        }
        @if (title()) {
          <df-alert-details>
            <ng-container [ngTemplateOutlet]="content" />
          </df-alert-details>
        }
      </df-alert>
    }
  `,
  imports: [DfAlert, DfAlertTitle, DfAlertDetails, NgTemplateOutlet],
  styles: `
    df-md-alert .df-alert-details > div:last-child {
      margin-bottom: 0 !important;
    }
    df-md-alert:not(:has(.df-alert-details)) .df-alert-title > div:last-child {
      margin-bottom: 0 !important;
    }
  `,
  encapsulation: ViewEncapsulation.None
})
export class MdAlert {
  private readonly layoutHeader = inject(MdLayoutHeaderComponent, { optional: true });

  readonly type = input<DfAlertType, string | undefined>('info', {
    transform: (value: string | undefined) => (value as DfAlertType) ?? 'info'
  });
  readonly title = input('');
  readonly isClosed = signal(false);
  readonly dismissible = input(false, { transform: booleanAttribute });

  public close() {
    this.isClosed.set(true);
    this.layoutHeader?.removeTemplate();
  }
}
