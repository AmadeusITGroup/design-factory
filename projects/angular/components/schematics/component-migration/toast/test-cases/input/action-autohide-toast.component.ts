import { Component } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory';
import { NgbToast } from '@ng-bootstrap/ng-bootstrap/toast';

@Component({
  selector: 'app-action-autohide-toast',
  template: `
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info">
      Auto-hiding by default, with an action
      <button type="button" class="btn btn-sm df-toast-action" (click)="undo()">Undo</button>
    </ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info" [autohide]="true">
      Auto-hiding explicitly, with an anchor action
      <a href="/history" class="df-toast-action">History</a>
    </ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info" [autohide]="false">
      Not auto-hiding, with an action
      <button type="button" class="btn btn-sm df-toast-action" (click)="undo()">Undo</button>
    </ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info">
      Auto-hiding, without an action
      <button type="button" class="btn btn-sm" (click)="undo()">Plain button</button>
    </ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info">
      Auto-hiding, with an action that is already migrated
      <button type="button" dfToastAction (click)="undo()">Undo</button>
    </ngb-toast>
  `,
  imports: [NgbToast, DfInsertIconDirective]
})
export class ActionAutohideToastComponent {
  undo() {}
}
