import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { type UiShellRouteData } from './route-data';

@Component({
  template: `
    <h1 class="h3">{{ data.title }}</h1>
    <p>This page has no content in this example.</p>
  `
})
export class UiShellPlaceholderPage {
  protected readonly data = inject(ActivatedRoute).snapshot.data as UiShellRouteData;
}
