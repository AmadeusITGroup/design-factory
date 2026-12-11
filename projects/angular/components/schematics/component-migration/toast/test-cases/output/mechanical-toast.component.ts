import { DfToast } from '@design-factory/angular/toast';
import { NgIf } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-mechanical-toast',
  styleUrl: './mechanical-toast.component.scss',
  template: `
    <df-toast type="success">Saved</df-toast>
    <df-toast type="info">Delay without auto-hide</df-toast>
    <df-toast type="info">Empty static auto-hide</df-toast>
    <df-toast autoHide [delay]="4000" (closed)="onHidden()" type="info">
      Payment method changed
    </df-toast>
    <df-toast
      class="text-nowrap"
      i18n="@@toast.refreshError"
      [delay]="3000" type="danger" autoHide
    >
      Currently unable to update the list.
    </df-toast>
    <df-toast
      id="common-toast"
      qa-id="copied-toast"
      *ngIf="copied"
      autoHide
      (closed)="copied = false" type="warning"
    >
      Copied
    </df-toast>
    @for (message of messages; track message) {
      <df-toast (shown)="onShown()" type="info" autoHide>{{ message }}</df-toast>
    }
    <df-toast [animated]="false" type="info" autoHide>Not animated</df-toast>
    <df-toast #toast type="info" autoHide>Template reference</df-toast>
    <!-- TODO(df-migration toast.unsupported-type): Legacy toast-tip is not a supported toast type and was replaced. Verify the chosen type. -->
    <df-toast type="info" autoHide>Unsupported tip type</df-toast>
    <!-- TODO(df-migration toast.appearance): [human] The legacy solid toast appearance is not available anymore. df-toast always uses the subtle appearance. -->
    <df-toast type="info" autoHide>Solid toast</df-toast>
    <!-- TODO(df-migration toast.host-classes): df-toast has a display: contents host, so mb-3, floating-centered-toast no longer affect layout. Move layout classes to a wrapper or container. -->
    <df-toast class="mb-3 floating-centered-toast" type="warning" autoHide>
      Layout classes
    </df-toast>
    <!-- TODO(df-migration toast.review): The legacy toast had no type class, so type="info" was set explicitly. Check that info fits. -->
    <df-toast type="info" autoHide>No type class</df-toast>
    <df-toast type="info" autoHide>Content layout classes</df-toast>
    <df-toast ariaLive="assertive" type="warning" autoHide>Static aria-live</df-toast>
    <!-- TODO(df-migration toast.aria-live): The legacy aria-live value cannot be copied as is. ariaLive accepts only polite or assertive; bind [ariaLive] with one of them or remove the attribute. -->
    <df-toast [attr.aria-live]="live" type="info" autoHide>Bound aria-live</df-toast>
    <!-- TODO(df-migration toast.delay): The static delay value is not a number. Bind a numeric [delay] in milliseconds. -->
    <!-- TODO(df-migration toast.header): [human] df-toast has no header. Move the header content into the toast message or redesign the toast. -->
    <df-toast header="Title" delay="short" type="info" autoHide>Header toast</df-toast>
  `,
  imports: [NgIf, DfToast]
})
export class MechanicalToastComponent {
  copied = true;
  messages = ['First', 'Second'];
  live = 'polite';

  onHidden() {}

  onShown() {}
}
