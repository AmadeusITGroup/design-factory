import { Component } from '@angular/core';
import { DfAlert, type DfAlertType } from '@design-factory/angular/alert';
import { DfSeparator } from '@design-factory/angular/separator';

@Component({
  selector: 'app-alert-types',
  imports: [DfAlert, DfSeparator],
  styles: `
    df-alert {
      margin-bottom: var(--df-spacing-5);
    }
  `,
  template: `
    @for (type of types; track type) {
      <div id="{{ type }}">
        <df-alert [type]="type" dismissible>{{ type }} alert</df-alert>
        <df-alert [type]="type">
          <div>{{ type }} alert</div>
          <df-separator />
          <div>{{ type }} alert</div>
        </df-alert>
      </div>
    }
  `
})
export class AlertTypes {
  readonly types: DfAlertType[] = ['success', 'danger', 'info', 'warning', 'tip'];
}
