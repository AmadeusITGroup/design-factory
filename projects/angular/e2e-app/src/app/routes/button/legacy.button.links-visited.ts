import { Component } from '@angular/core';

@Component({
  selector: 'app-legacy-button-link-visited',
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
      <a href="/" class="btn btn-primary">Primary solid</a>
    </div>

    <div id="mirror" class="demo-grid-alt-body">
      <a href="/" class="btn df-btn-primary-mirror">Primary solid</a>
    </div>
  `
})
export class LegacyButtonLinkVisited {}
