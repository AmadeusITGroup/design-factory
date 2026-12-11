import { Component } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory/icon';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

@Component({
  selector: 'app-alert-legacy-types',
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  imports: [DfInsertIconDirective, NgbAlert],
  template: `
    @for (type of types; track type) {
      <div id="{{ type }}">
        <ngb-alert [type]="type" dfInsertAlertIcon>{{ type }} alert</ngb-alert>
        <ngb-alert [type]="type" dfInsertAlertIcon [dismissible]="false">
          <div>{{ type }} alert</div>
          <hr />
          <div>{{ type }} alert</div>
        </ngb-alert>
      </div>
    }
  `
})
export class AlertLegacyTypes {
  readonly types = ['success', 'danger', 'info', 'warning', 'tip'];
}
