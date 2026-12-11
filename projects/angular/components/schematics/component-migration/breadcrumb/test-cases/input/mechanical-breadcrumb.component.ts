import { Component } from '@angular/core';

@Component({
  selector: 'app-mechanical-breadcrumb',
  template: `
    <nav aria-label="Breadcrumb example">
      <ul class="breadcrumb">
        <li class="breadcrumb-item">
          <a class="df-breadcrumb-icon" href="javascript:void(0);">Previous Level</a>
        </li>
        <li class="breadcrumb-item"><a href="/level1">Level 1</a></li>
        <li class="breadcrumb-item"><a href="/level2">Level 2</a></li>
        <li class="breadcrumb-item active" aria-current="page">Current Page</li>
      </ul>
    </nav>

    <nav
      aria-label="Account breadcrumb"
      class="breadcrumb-navigation"
      id="account-breadcrumb"
      trackingDirective
      [attr.data-section]="section"
      (click)="trackBreadcrumb()"
      #accountBreadcrumb>
      <ul class="breadcrumb">
        <li class="breadcrumb-item"><a href="/account">Account</a></li>
        <li class="breadcrumb-item active" aria-current="page">Settings</li>
      </ul>
    </nav>

    <nav [attr.aria-label]="'AX.CORE.BREADCRUMB.NAV.LABEL' | translate">
      <ul class="breadcrumb">
        <li class="breadcrumb-item"><a href="/level1">Level 1</a></li>
        <li class="breadcrumb-item active" aria-current="page">Level 2</li>
      </ul>
    </nav>

    <ul class="breadcrumb breadcrumb-lg">
      <li class="breadcrumb-item">
        <a href="/home"><span class="df-breadcrumb-item-icon fa-light fa-home"></span>Home</a>
      </li>
      <li class="breadcrumb-item active" aria-current="page">
        <span class="df-breadcrumb-item-icon fa-light fa-user"></span>Profile
      </li>
    </ul>

    <ul class="breadcrumb" aria-label="Account">
      @switch (accountType) {
        @case ('business') {
          <li class="breadcrumb-item"><a href="/business">Business</a></li>
        }
        @default {
          <li class="breadcrumb-item active" aria-current="page">Personal</li>
        }
      }
    </ul>
  `,
  styleUrl: './mechanical-breadcrumb.component.scss',
  imports: []
})
export class MechanicalBreadcrumbComponent {}
