import { Component } from '@angular/core';

@Component({
  selector: 'app-legacy-breadcrumb-link-visited',
  styles: `
    a:visited {
      color: lime;
      border-color: lime;
    }

    #default {
      padding: 1rem;
    }
  `,
  template: `
    <div id="default">
      <nav aria-label="Breadcrumb">
        <ul class="breadcrumb">
          <li class="breadcrumb-item"><a class="df-breadcrumb-icon" href="/level1">Previous level</a></li>
          <li class="breadcrumb-item"><a href="/level1">Level 1</a></li>
          <li class="breadcrumb-item"><a href="/level2">Level 2</a></li>
          <li class="breadcrumb-item active" aria-current="page">Current page</li>
        </ul>
      </nav>
    </div>
  `
})
export class LegacyBreadcrumbLinkVisited {}
