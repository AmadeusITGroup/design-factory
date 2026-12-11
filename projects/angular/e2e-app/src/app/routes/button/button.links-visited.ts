import { Component } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';

@Component({
  selector: 'app-button-link-visited',
  imports: [DfButton],
  styleUrls: ['./button.demo.scss'],
  styles: `
    a:visited {
      color: lime;
      border-color: lime;
    }

    #default,
    #mirror {
      padding: 1rem;
    }
  `,
  template: `
    <div id="default">
      <a dfButton href="/">Primary solid</a>
    </div>

    <div id="mirror" class="demo-grid-alt-body">
      <a dfButton href="/" mirror>Primary solid</a>
    </div>
  `
})
export class ButtonLinkVisited {}
