import { Component } from '@angular/core';

@Component({
  imports: [],
  template: `
    <div class="form-check">
      <input class="form-check-input" type="checkbox" [id]="notificationId" (change)="setNotifications($event.target.checked)" />
      <label class="form-check-label" [for]="notificationId">Notifications</label>
    </div>
  `
})
export class EventCheckboxComponent {}
