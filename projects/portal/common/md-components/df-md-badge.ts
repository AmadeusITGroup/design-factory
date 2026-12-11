import { Component, input } from '@angular/core';
import { DfBadge, type DfBadgeSize, type DfBadgeType } from '@design-factory/angular/badge';

@Component({
  selector: 'df-md-badge',
  imports: [DfBadge],
  template: `<df-badge [size]="size()" [type]="type()"><ng-content /></df-badge>`
})
export class MdBadge {
  readonly size = input<DfBadgeSize>('md');
  readonly type = input<DfBadgeType>('info');
}
