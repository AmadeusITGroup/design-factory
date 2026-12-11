import { Component } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap/tooltip';

@Component({
  selector: 'app-animation-tooltip',
  template: `
    <button ngbTooltip="Animated tooltip" [animation]="false">No animation</button>
    <button ngbTooltip="Dynamic animation tooltip" [animation]="animated">Dynamic animation</button>
  `,
  imports: [NgbTooltip]
})
export class AnimationTooltipComponent {
  animated = true;
}
