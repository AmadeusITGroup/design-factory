import { Component } from '@angular/core';
import { DfAlert } from '@design-factory/angular/alert';

@Component({
  selector: 'app-alert-default',
  imports: [DfAlert],
  template: `<df-alert>Default alert</df-alert>`
})
export class AlertDefault {}
