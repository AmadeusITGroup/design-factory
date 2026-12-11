import { Component } from '@angular/core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-side-effects-tabset',
  template: `
    <ul ngbNav #nav="ngbNav" class="nav-tabs" aria-label="Tabs" [(activeId)]="active">
      <li ngbNavItem="one">
        <a ngbNavLink (click)="active = 'one'; save()">One</a>
        <ng-template ngbNavContent>One content</ng-template>
      </li>
      <li ngbNavItem="two">
        <a ngbNavLink (keydown)="save(); $event.preventDefault()">Two</a>
        <ng-template ngbNavContent>Two content</ng-template>
      </li>
      <li ngbNavItem="three">
        <a ngbNavLink (keyup)="save(); $event.preventDefault()">Three</a>
        <ng-template ngbNavContent>Three content</ng-template>
      </li>
      <li ngbNavItem="four">
        <a ngbNavLink (click)="active = 'four'" (keydown)="$event.preventDefault()">Four</a>
        <ng-template ngbNavContent>Four content</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="nav"></div>

    <ul ngbNav class="nav-tabs" aria-label="Routed tabs">
      <li ngbNavItem="home">
        <a ngbNavLink routerLink="/home" (keydown)="$event.preventDefault()">Home</a>
      </li>
      <li ngbNavItem="settings">
        <a ngbNavLink routerLink="/settings" (keydown)="save(); $event.preventDefault()">Settings</a>
      </li>
    </ul>
  `,
  imports: [NgbNavModule]
})
export class SideEffectsTabsetComponent {
  active = 'one';

  save() {}
}
