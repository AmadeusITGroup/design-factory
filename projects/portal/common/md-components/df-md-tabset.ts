import { NgTemplateOutlet } from '@angular/common';
import { Component, contentChildren } from '@angular/core';
import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';
import { MdTab } from './df-md-tab';

@Component({
  selector: 'df-md-tabset',
  template: `
    <df-tabset alignment="justified" class="mt-6" aria-label="Content sections">
      @for (tab of tabs(); track tab) {
        <df-tab [label]="tab.title() ?? ''">
          <ng-template dfTabContent>
            <ng-container [ngTemplateOutlet]="tab.body()" />
          </ng-template>
        </df-tab>
      }
    </df-tabset>
  `,
  imports: [DfTabSet, DfTab, DfTabContent, NgTemplateOutlet]
})
export class MdTabset {
  readonly tabs = contentChildren(MdTab);
}
