import { Component } from '@angular/core';
import type { DfTagAppearance, DfTagType } from '@design-factory/angular/tag';
import { DfTag } from '@design-factory/angular/tag';

@Component({
  selector: 'df-demo-tag-variants',
  templateUrl: './tag-variants.html',
  imports: [DfTag]
})
export class DfDemoTagVariants {
  readonly types: DfTagType[] = ['neutral', 'success', 'info', 'warning', 'danger', 'tip', 'chromatic1', 'chromatic2'];
  readonly appearances: DfTagAppearance[] = ['soft', 'outline'];
}
