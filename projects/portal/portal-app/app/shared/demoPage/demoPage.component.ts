import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'df-demo-page-routlet',
  template: `<router-outlet class="df-scroll-content" />`,
  imports: [RouterOutlet],
  host: {
    style: 'display: contents;'
  }
})
export class DfDemoPageRoutletComponent {}

@Component({
  selector: 'df-demo-page',
  templateUrl: './demoPage.component.html',
  imports: [DfDemoPageRoutletComponent],
  host: {
    class: 'd-flex flex-grow-1'
  }
})
export default class DfDemoPageComponent {}
