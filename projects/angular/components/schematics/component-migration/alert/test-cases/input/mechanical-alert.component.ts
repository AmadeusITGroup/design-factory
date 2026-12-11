import { Component, ViewChild } from '@angular/core';
import { DfInsertIconDirective } from '@design-factory/design-factory';
import { NgbAlert as LegacyAlert, NgbAlertModule } from '@ng-bootstrap/ng-bootstrap/alert';

@Component({
  selector: 'app-mechanical-alert',
  styles: '.alert-dismissible { padding-inline-end: 3rem; }',
  styleUrl: './mechanical-alert.component.scss',
  template: `
    <ngb-alert dfInsertAlertIcon>Simple alert</ngb-alert>
    <ngb-alert animation="false">Static animation</ngb-alert>
    <ngb-alert [animation]="animated">Bound animation</ngb-alert>
    <ngb-alert (close)="onClose()">Close output</ngb-alert>
    <ngb-alert [dismissible]="true">Explicitly dismissible alert</ngb-alert>
    <ngb-alert [dismissible]="false">Explicitly fixed alert</ngb-alert>
    <ngb-alert [dismissible]="dismissible">Dynamically dismissible alert</ngb-alert>
    <ngb-alert dismissible>Dismissible attribute alert</ngb-alert>
    <ngb-alert class="mb-4 df-alert-sm">Small alert</ngb-alert>
    <ngb-alert class="df-alert-lg">Large alert</ngb-alert>
    <ngb-alert class="df-page-alert">Page alert</ngb-alert>
    <ngb-alert class="mb-4 df-card-alert">Card alert</ngb-alert>
    <ngb-alert class="df-page-alert df-superheader">Superheader page alert</ngb-alert>
    <ngb-alert class="mt-3" type="success">Supported success</ngb-alert>
    <ngb-alert class="mt-5 word-break-all" type="danger">Word break alert</ngb-alert>
    <ngb-alert type="tip">Supported tip</ngb-alert>
    <ngb-alert type="primary">Primary becomes info</ngb-alert>
    <ngb-alert [type]="alertType">Dynamic type stays dynamic</ngb-alert>
    <ngb-alert #alert="ngbAlert" #plain>Template reference alert</ngb-alert>
  `,
  imports: [DfInsertIconDirective, LegacyAlert, NgbAlertModule]
})
export class MechanicalAlertComponent {
  @ViewChild(LegacyAlert) alert!: LegacyAlert;
  dismissible = true;

  onClose() {}
}
