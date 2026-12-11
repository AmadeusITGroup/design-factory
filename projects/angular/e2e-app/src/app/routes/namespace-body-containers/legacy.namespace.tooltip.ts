import { Component } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  template: `
    <button type="button" class="btn btn-outline-neutral" ngbTooltip="Tooltip content">Show tooltip</button>
  `,
  imports: [NgbTooltip]
})
export class LegacyNamespaceTooltip {}
