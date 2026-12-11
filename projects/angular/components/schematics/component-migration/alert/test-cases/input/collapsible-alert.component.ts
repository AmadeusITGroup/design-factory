import { Component } from '@angular/core';
import { NgbAlert } from '@ng-bootstrap/ng-bootstrap/alert';

@Component({
  selector: 'app-collapsible-alert',
  template: `
    <ngb-alert>
      <div class="df-alert-collapse-main-text">Collapsed title</div>
      <div [ngbCollapse]="collapsed" class="df-alert-collapsed-text">Collapsed details</div>
    </ngb-alert>
  `,
  imports: [NgbAlert]
})
export class CollapsibleAlertComponent {
  collapsed = true;
}
