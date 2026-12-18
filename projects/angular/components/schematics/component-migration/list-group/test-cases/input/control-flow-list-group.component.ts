import { Component } from '@angular/core';

@Component({
  selector: 'app-control-flow-list-group',
  template: `
    <ul class="list-group">
      @for (item of items; track item.id) {
        <li class="list-group-item" [class.active]="item.active">{{ item.label }}</li>
      }
      @if (show) {
        <li class="list-group-item disabled">Conditional disabled</li>
      }
    </ul>

    <div class="list-group">
      <a class="list-group-item" *ngFor="let link of links" [routerLink]="link.url" routerLinkActive="active">{{
        link.label
      }}</a>
      <button type="button" class="list-group-item active" *ngIf="show">Conditional active</button>
    </div>

    @for (group of groups; track group.id) {
      <ul class="list-group">
        <li class="list-group-item">{{ group.label }}</li>
      </ul>
    }

    @if (show) {
      <ul class="list-group list-group-flush">
        <li class="list-group-item">Conditional group</li>
      </ul>
    }
  `
})
export class ControlFlowListGroupComponent {
  groups = [{ id: 1, label: 'Group' }];
  items = [{ id: 1, label: 'Item', active: false }];
  links = [{ url: '/home', label: 'Home' }];
  show = true;
}
