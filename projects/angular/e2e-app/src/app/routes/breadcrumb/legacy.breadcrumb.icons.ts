import { Component } from '@angular/core';

@Component({
  template: `
    <div id="container" style="padding: 10px; display: inline-block;">
      <nav aria-label="Breadcrumb">
        <ul class="breadcrumb">
          <li class="breadcrumb-item"><a class="df-breadcrumb-icon" href="/level2">Previous level</a></li>
          <li class="breadcrumb-item">
            <a href="/level1"><span class="df-breadcrumb-item-icon fa-light fa-home"></span>Level 1</a>
          </li>
          <li class="breadcrumb-item">
            <a href="/level2"><span class="df-breadcrumb-item-icon fa-light fa-home"></span>Level 2</a>
          </li>
          <li class="breadcrumb-item active" aria-current="page">
            <span class="df-breadcrumb-item-icon fa-light fa-home"></span>Current page
          </li>
        </ul>
      </nav>
    </div>
  `
})
export class LegacyBreadcrumbIcons {}
