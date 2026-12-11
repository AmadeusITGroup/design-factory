import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'df-demo-root',
  imports: [RouterOutlet],
  template: `<router-outlet />`
})
export class RootComponent {}
