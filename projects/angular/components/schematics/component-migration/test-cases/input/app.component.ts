import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {}

@Component({
  selector: 'app-inline',
  template: `
    <ngb-alert data-generic-before>Inline alert</ngb-alert>
    <button class="btn btn-primary" data-generic-before type="button">Inline button</button>
  `
})
export class InlineComponent {}
