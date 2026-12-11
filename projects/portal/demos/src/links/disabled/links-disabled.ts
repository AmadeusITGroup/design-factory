import { Component } from '@angular/core';
import { DfDisabledLink } from '@design-factory/angular/link';

@Component({
  selector: 'df-demo-links-disabled',
  template: ` This is a <a dfDisabledLink href="javascript:void(0)">Disabled link</a> `,
  imports: [DfDisabledLink]
})
export class DfDemoLinksDisabled {}
