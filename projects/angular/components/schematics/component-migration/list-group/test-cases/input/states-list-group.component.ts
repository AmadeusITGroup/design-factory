import { Component } from '@angular/core';

@Component({
  selector: 'app-states-list-group',
  template: `
    <div class="list-group">
      <button type="button" class="list-group-item list-group-item-action active" aria-current="true">Static active</button>
      <button type="button" class="list-group-item" [class.active]="isActive" [attr.aria-current]="isActive">
        Bound active
      </button>
      <button type="button" class="list-group-item" [class.disabled]="busy">Bound disabled</button>
      <button type="button" class="list-group-item" aria-current="true">Current without active</button>
      <button type="button" class="list-group-item disabled">Static disabled class</button>
      <button type="button" class="list-group-item" disabled [class.disabled]="busy">Native disabled</button>
    </div>

    <div class="list-group">
      <a class="list-group-item list-group-item-action" href="/home">Plain link</a>
      <a class="list-group-item active" href="/home" aria-current="page">Active link</a>
      <a class="list-group-item" href="/home" [class.active]="isActive" [attr.aria-current]="isActive ? 'page' : null"
        >Bound active link</a
      >
      <a class="list-group-item" href="/home" aria-current="page">Current link without active</a>
      <a class="list-group-item" href="/home" aria-current="false">Not current link</a>
      <a class="list-group-item" href="/step" aria-current="step">Step link</a>
      <a class="list-group-item" href="/home" [attr.aria-current]="cur ? 'page' : null">Bound current link</a>
      <a class="list-group-item" routerLink="/home" routerLinkActive="active">Router link</a>
      <a class="list-group-item" routerLink="/home" routerLinkActive="active" ariaCurrentWhenActive="location"
        >Router link with aria</a
      >
      <a class="list-group-item" routerLink="/home" routerLinkActive="active fw-bold">Router link with classes</a>
      <a class="list-group-item" routerLink="/home" routerLinkActive="selected">Router link without active</a>
      <a class="list-group-item" routerLink="/home" [routerLinkActive]="['active']">Bound router link</a>
      <a class="list-group-item" routerLink="/home" [routerLinkActive]="activeClass">Variable router link</a>
      <a class="list-group-item disabled" href="/home" aria-disabled="true" tabindex="-1">Disabled link</a>
      <a
        class="list-group-item"
        href="/home"
        [class.disabled]="busy"
        [attr.aria-disabled]="busy"
        [class.active]="isActive"
        >Bound disabled link</a
      >
      <a class="list-group-item" href="/home">Link <button type="button" (click)="go()">Remove</button></a>
    </div>

    <ul class="list-group">
      <li class="list-group-item active">Static active</li>
      <li class="list-group-item" [class.active]="isActive">Bound static active</li>
      <li class="list-group-item" [ngClass]="{ active: isActive }">Dynamic active</li>
      <li class="list-group-item" [ngClass]="itemClass">Dynamic other</li>
      <li class="list-group-item disabled">Static disabled</li>
      <li class="list-group-item" [class.disabled]="busy">Bound static disabled</li>
    </ul>
  `
})
export class StatesListGroupComponent {
  activeClass = 'active';
  busy = false;
  cur = false;
  isActive = false;
  itemClass = 'x';
  go() {}
}
