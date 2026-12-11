import { Component, signal } from '@angular/core';

@Component({
  selector: 'df-demo-list-deprecated-custom',
  templateUrl: './list-custom.html'
})
export class DfdListDeprecatedCustom {
  readonly selected = signal(0);
}
