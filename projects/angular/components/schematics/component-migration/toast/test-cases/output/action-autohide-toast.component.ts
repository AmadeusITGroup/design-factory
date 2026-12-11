import { DfToast, DfToastAction } from '@design-factory/angular/toast';
import { Component } from '@angular/core';

@Component({
  selector: 'app-action-autohide-toast',
  template: `
    <!-- TODO(df-migration toast.review): The toast has an action and auto-hides, so users may lose access to the action. DF guidelines recommend keeping such a toast open and closable. -->
    <df-toast type="info" autoHide>
      Auto-hiding by default, with an action
      <button type="button" dfToastAction (click)="undo()">Undo</button>
    </df-toast>
    <!-- TODO(df-migration toast.review): The toast has an action and auto-hides, so users may lose access to the action. DF guidelines recommend keeping such a toast open and closable. -->
    <!-- TODO(df-migration toast.action): A projected element uses the legacy df-toast-action class and was not converted. Use <button dfToastAction> for a text button. -->
    <df-toast autoHide type="info">
      Auto-hiding explicitly, with an anchor action
      <a href="/history" class="df-toast-action">History</a>
    </df-toast>
    <df-toast type="info">
      Not auto-hiding, with an action
      <button type="button" dfToastAction (click)="undo()">Undo</button>
    </df-toast>
    <df-toast type="info" autoHide>
      Auto-hiding, without an action
      <button type="button" class="btn btn-sm" (click)="undo()">Plain button</button>
    </df-toast>
    <df-toast type="info" autoHide>
      Auto-hiding, with an action that is already migrated
      <button type="button" dfToastAction (click)="undo()">Undo</button>
    </df-toast>
  `,
  imports: [DfToast, DfToastAction]
})
export class ActionAutohideToastComponent {
  undo() {}
}
