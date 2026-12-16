import { Component, input } from '@angular/core';
import { NgbPopoverModule } from '@ng-bootstrap/ng-bootstrap/popover';

@Component({
  selector: 'app-position-target-popover',
  imports: [NgbPopoverModule],
  template: `
    <div #field id="field"></div>
    <button ngbPopover="Field" [positionTarget]="field">Local element</button>
    <button ngbPopover="Component" [positionTarget]="target()">Component property</button>
    <button ngbPopover="Static" positionTarget="#field">Selector</button>
    <button ngbPopover="Literal" [positionTarget]="'#field'">Bound selector</button>
    <button ngbPopover="Dynamic" [positionTarget]="selector">String property</button>
    <button ngbPopover="Mixed" [positionTarget]="mixed">Mixed property</button>
  `
})
export class PositionTargetPopoverComponent {
  readonly target = input.required<HTMLElement>();
  selector = '#field';
  mixed: string | HTMLElement = '#field';
}
