import { Component } from '@angular/core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-basic-tabset',
  template: `
    <ul ngbNav #nav="ngbNav" class="nav-tabs" [(activeId)]="active" aria-label="Basic tabs">
      <li ngbNavItem="first">
        <a ngbNavLink data-text="First">First</a>
        <ng-template ngbNavContent>
          <p>First content</p>
        </ng-template>
      </li>
      <li [ngbNavItem]="'second'" [disabled]="secondDisabled">
        <a ngbNavLink href="" role="tab" [attr.data-text]="secondLabel">{{ secondLabel }}</a>
        <ng-template ngbNavContent>Second content</ng-template>
      </li>
      <li ngbNavItem="third">
        <a ngbNavLink i18n="@@thirdTab">Third tab</a>
        <ng-template ngbNavContent>Third content</ng-template>
      </li>
      <li ngbNavItem="fourth" disabled>
        <a ngbNavLink><i class="fa-solid fa-star" aria-hidden="true"></i> Starred</a>
        <ng-template ngbNavContent>Fourth content</ng-template>
      </li>
    </ul>
    <div [ngbNavOutlet]="nav" class="mt-3"></div>

    <nav
      ngbNav
      #numbers="ngbNav"
      class="nav nav-tabs"
      [activeId]="activeNumber"
      (activeIdChange)="activeNumber = $event"
      [attr.aria-label]="numbersLabel"
      i18n-aria-label
    >
      <ng-container [ngbNavItem]="1">
        <button ngbNavLink>One</button>
        <ng-template ngbNavContent>One content</ng-template>
      </ng-container>
      <ng-container ngbNavItem="2">
        <button ngbNavLink>Two</button>
        <ng-template ngbNavContent>Two content</ng-template>
      </ng-container>
    </nav>
    <div [ngbNavOutlet]="numbers"></div>
  `,
  imports: [NgbNavModule]
})
export class BasicTabsetComponent {
  active = 'first';
  activeNumber = 1;
  secondDisabled = false;
  secondLabel = 'Second';
  numbersLabel = 'Numbers';
}
