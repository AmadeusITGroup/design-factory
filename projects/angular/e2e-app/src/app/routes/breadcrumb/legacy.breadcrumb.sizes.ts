import { Component, input } from '@angular/core';

@Component({
  template: `
    <div id="container" style="padding: 10px; display: inline-block;">
      <nav aria-label="Breadcrumb">
        <ul [class]="'breadcrumb' + (size() !== 'md' ? ' breadcrumb-' + size() : '')">
          <li class="breadcrumb-item"><a class="df-breadcrumb-icon" href="/level2">Previous level</a></li>
          <li class="breadcrumb-item"><a href="/level1">Level 1</a></li>
          <li class="breadcrumb-item"><a href="/level2">Level 2</a></li>
          <li class="breadcrumb-item active" aria-current="page">Current page</li>
        </ul>
      </nav>
    </div>
  `
})
export class LegacyBreadcrumbSizes {
  readonly size = input<'sm' | 'md' | 'lg'>('md');
}
