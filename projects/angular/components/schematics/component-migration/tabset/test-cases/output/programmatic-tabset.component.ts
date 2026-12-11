import { DfTab, DfTabContent, DfTabSet } from '@design-factory/angular/tabset';
import { Component, ViewChild } from '@angular/core';
import { NgbNav, NgbNavChangeEvent, NgbNavContentContext } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-programmatic-tabset',
  template: `
    <df-tabset aria-label="Programmatic">
      <df-tab id="a" label="A">
        <ng-template dfTabContent>A content</ng-template>
      </df-tab>
    </df-tabset>
  `,
  imports: [DfTab, DfTabContent, DfTabSet]
})
export class ProgrammaticTabsetComponent {
  // TODO(df-migration tabset.programmatic-api): This code uses legacy NgbNav TypeScript APIs. Replace NgbNav.select() with an update of the bound selected model, NgbNavChangeEvent with canSelect/selectedChange, and NgbNav or NgbNavItem queries with DfTabSet or DfTab. Template references exporting ngbNav are kept on the new tabset when they are used, so queries by name such as viewChild('nav') return a DfTabSet.
  @ViewChild(NgbNav) nav?: NgbNav;

  // TODO(df-migration tabset.programmatic-api): This code uses legacy NgbNav TypeScript APIs. Replace NgbNav.select() with an update of the bound selected model, NgbNavChangeEvent with canSelect/selectedChange, and NgbNav or NgbNavItem queries with DfTabSet or DfTab. Template references exporting ngbNav are kept on the new tabset when they are used, so queries by name such as viewChild('nav') return a DfTabSet.
  onChange(event: NgbNavChangeEvent) {
    this.nav?.select(event.nextId);
  }

  selectFirst() {
    // TODO(df-migration tabset.programmatic-api): This code uses legacy NgbNav TypeScript APIs. Replace NgbNav.select() with an update of the bound selected model, NgbNavChangeEvent with canSelect/selectedChange, and NgbNav or NgbNavItem queries with DfTabSet or DfTab. Template references exporting ngbNav are kept on the new tabset when they are used, so queries by name such as viewChild('nav') return a DfTabSet.
    const nav: NgbNav | undefined = this.nav;
    nav?.select('a');
  }

  // TODO(df-migration tabset.programmatic-api): This code uses legacy NgbNav TypeScript APIs. Replace NgbNav.select() with an update of the bound selected model, NgbNavChangeEvent with canSelect/selectedChange, and NgbNav or NgbNavItem queries with DfTabSet or DfTab. Template references exporting ngbNav are kept on the new tabset when they are used, so queries by name such as viewChild('nav') return a DfTabSet.
  isContentActive(context: NgbNavContentContext) {
    return context.$implicit;
  }
}
