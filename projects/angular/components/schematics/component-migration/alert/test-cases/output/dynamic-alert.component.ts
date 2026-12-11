import { DfAlert } from '@design-factory/angular/alert';
import { Component } from '@angular/core';

@Component({
  selector: 'app-dynamic-alert',
  template: `
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration alert.dynamic-class): Dynamic alert classes were not migrated. Check whether they still target legacy alert classes. -->
    <df-alert dismissible [class]="alertClasses">Dynamic class alert</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration alert.dynamic-class): Dynamic alert classes were not migrated. Check whether they still target legacy alert classes. -->
    <df-alert dismissible [ngClass]="alertClassMap">Dynamic ngClass alert</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration alert.dynamic-class): Dynamic alert classes were not migrated. Check whether they still target legacy alert classes. -->
    <!-- TODO(df-migration alert.dynamic-legacy-class): Dynamic legacy alert class binding was not migrated. Convert it to size or appearance input logic. -->
    <df-alert dismissible [class.df-alert-sm]="small">Dynamic legacy class alert</df-alert>
    <!-- TODO(df-migration alert.review): This alert was migrated automatically. Verify behavior and visual appearance. -->
    <!-- TODO(df-migration alert.dynamic-class): Dynamic alert classes were not migrated. Check whether they still target legacy alert classes. -->
    <!-- TODO(df-migration alert.dynamic-legacy-class): Dynamic legacy alert class binding was not migrated. Convert it to size or appearance input logic. -->
    <!-- TODO(df-migration alert.page-level-layout): [human] Legacy df-page-alert fixed positioning was not migrated. Move this banner into the page layout alert slot or add app-owned positioning below the top navigation. -->
    <df-alert dismissible [class.df-page-alert]="pageLevel">Dynamic page alert</df-alert>
  `,
  imports: [DfAlert]
})
export class DynamicAlertComponent {
  alertClasses = 'df-alert-sm';
  alertClassMap = { 'df-alert-lg': true };
  small = true;
  pageLevel = true;
}
