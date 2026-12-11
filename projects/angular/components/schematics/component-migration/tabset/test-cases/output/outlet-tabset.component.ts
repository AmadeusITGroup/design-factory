import { DfTab, DfTabContent, DfTabSet, DfTabSetOutlet } from '@design-factory/angular/tabset';
import { Component } from '@angular/core';
// TODO(df-migration tabset.legacy-import): Legacy nav import remains for second-pass verification. Remove it after confirming no legacy ngbNav APIs need it.
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-outlet-tabset',
  template: `
    <!-- TODO(df-migration tabset.outlet): No [ngbNavOutlet] bound to this nav was found in this template. Panels now render inside df-tabset; if they must render elsewhere, bind [panelOutlet] to a df-tabset-outlet. -->
    <df-tabset aria-label="Without outlet">
      <df-tab id="a" label="A">
        <ng-template dfTabContent>A content</ng-template>
      </df-tab>
    </df-tabset>

    <df-tabset aria-label="Several outlets">
      <df-tab id="a" label="A">
        <ng-template dfTabContent>A content</ng-template>
      </df-tab>
    </df-tabset>
    <!-- TODO(df-migration tabset.outlet): This legacy outlet was not migrated because it has content, is inside a structural directive or block, or the nav has several outlets. Panels now render inside df-tabset; use [panelOutlet] with a df-tabset-outlet that the df-tabset can reference to render them here. -->
    <div [ngbNavOutlet]="multiple"></div>
    <!-- TODO(df-migration tabset.outlet): This legacy outlet was not migrated because it has content, is inside a structural directive or block, or the nav has several outlets. Panels now render inside df-tabset; use [panelOutlet] with a df-tabset-outlet that the df-tabset can reference to render them here. -->
    <div [ngbNavOutlet]="multiple" class="d-print-block"></div>

    <df-tabset aria-label="Extra items" [panelOutlet]="tabPanels">
      <df-tab id="a" label="A">
        <ng-template dfTabContent>A content</ng-template>
      </df-tab>
      <!-- TODO(df-migration tabset.non-tab-item): This element is not a tab and is not rendered inside the new tabset anymore. Move it outside the tabset or turn it into a tab. -->
      <li class="ms-auto">
        <button type="button" class="btn btn-link" (click)="refresh()">Refresh</button>
      </li>
    </df-tabset>
    <df-tabset-outlet #tabPanels data-testid="panels" />
  `,
  imports: [NgbNavModule, DfTab, DfTabContent, DfTabSet, DfTabSetOutlet]
})
export class OutletTabsetComponent {
  refresh() {}
}
