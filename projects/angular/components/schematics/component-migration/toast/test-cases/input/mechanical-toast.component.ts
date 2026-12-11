import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory';
import { NgbToast } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-mechanical-toast',
  styleUrl: './mechanical-toast.component.scss',
  template: `
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-success" [autohide]="false">Saved</ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info" [autohide]="false" [delay]="3000">Delay without auto-hide</ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info" autohide delay="4000">Empty static auto-hide</ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-light toast-info" [autohide]="true" delay="4000" (hidden)="onHidden()">
      Payment method changed
    </ngb-toast>
    <ngb-toast
      dfInsertToastIcon
      class="df-toast-subtle toast-danger text-nowrap"
      i18n="@@toast.refreshError"
      [delay]="3000"
    >
      Currently unable to update the list.
    </ngb-toast>
    <ngb-toast
      id="common-toast"
      qa-id="copied-toast"
      *ngIf="copied"
      dfInsertToastIcon
      class="df-toast-subtle toast-warning"
      autohide="false"
      (hidden)="copied = false"
    >
      Copied
    </ngb-toast>
    @for (message of messages; track message) {
      <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info" (shown)="onShown()">{{ message }}</ngb-toast>
    }
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info" [animation]="false">Not animated</ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info" #toast="ngbToast">Template reference</ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-tip">Unsupported tip type</ngb-toast>
    <ngb-toast dfInsertToastIcon class="toast-info">Solid toast</ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-warning d-flex mb-3 floating-centered-toast">
      Layout classes
    </ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle">No type class</ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-dismissible df-toast-subtle toast-info d-flex">Content layout classes</ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-warning" aria-live="assertive">Static aria-live</ngb-toast>
    <ngb-toast dfInsertToastIcon class="df-toast-subtle toast-info" [attr.aria-live]="live">Bound aria-live</ngb-toast>
    <ngb-toast class="df-toast-subtle toast-info" header="Title" delay="short">Header toast</ngb-toast>
  `,
  imports: [NgIf, DfInsertIconDirective, NgbToast]
})
export class MechanicalToastComponent {
  copied = true;
  messages = ['First', 'Second'];
  live = 'polite';

  onHidden() {}

  onShown() {}
}
