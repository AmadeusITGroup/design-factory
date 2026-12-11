import { DfAlert as LegacyAlert } from '@design-factory/angular/alert';
import { Component, ViewChild } from '@angular/core';

@Component({
  selector: 'app-mechanical-alert',
  styles: '/* TODO(df-migration alert.style): [human] Legacy alert selector uses .alert-dismissible. Review the style mapping in .df-migration/alert/guide.md. */ .alert-dismissible { padding-inline-end: 3rem; }',
  styleUrl: './mechanical-alert.component.scss',
  template: `
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert dismissible class="mb-5">Simple alert</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert dismissible animated="false" class="mb-5">Static animation</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert dismissible [animated]="animated" class="mb-5">Bound animation</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert dismissible (closed)="onClose()" class="mb-5">Close output</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert dismissible class="mb-5">Explicitly dismissible alert</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert class="mb-5">Explicitly fixed alert</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert [dismissible]="dismissible" class="mb-5">Dynamically dismissible alert</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert dismissible class="mb-5">Dismissible attribute alert</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert dismissible class="mb-4" size="sm">Small alert</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert dismissible class="mb-5" size="lg">Large alert</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration alert.page-level-layout): [human] Legacy df-page-alert fixed positioning was not migrated. Move this banner into the page layout alert slot or add app-owned positioning below the top navigation. -->
    <df-alert dismissible appearance="banner">Page alert</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert dismissible class="mb-4" appearance="banner">Card alert</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration alert.page-level-layout): [human] Legacy df-page-alert fixed positioning was not migrated. Move this banner into the page layout alert slot or add app-owned positioning below the top navigation. -->
    <df-alert dismissible class="df-superheader" appearance="banner">Superheader page alert</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert dismissible class="mt-3 mb-5" type="success">Supported success</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert dismissible class="mt-5 word-break-all mb-5" type="danger">Word break alert</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert dismissible type="tip" class="mb-5">Supported tip</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert dismissible type="info" class="mb-5">Primary becomes info</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration alert.dynamic-type): Dynamic alert type was preserved. Verify it only produces df-alert supported types. -->
    <df-alert dismissible [type]="alertType" class="mb-5">Dynamic type stays dynamic</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <df-alert dismissible #alert #plain class="mb-5">Template reference alert</df-alert>
  `,
  imports: [LegacyAlert]
})
export class MechanicalAlertComponent {
  @ViewChild(LegacyAlert) alert!: LegacyAlert;
  dismissible = true;

  onClose() {}
}
