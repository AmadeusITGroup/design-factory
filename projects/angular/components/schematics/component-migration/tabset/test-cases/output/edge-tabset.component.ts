import { DfTab, DfTabContent, DfTabSet, DfTabSetOutlet } from '@design-factory/angular/tabset';
import { NgClass, NgIf } from '@angular/common';
import { Component } from '@angular/core';
// TODO(df-migration tabset.legacy-import): Legacy nav import remains for second-pass verification. Remove it after confirming no legacy ngbNav APIs need it.
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-edge-tabset',
  template: `
    <!-- TODO(df-migration tabset.ids): domId="tab-a" was removed because the tab id is also its DOM id. Tab ids are now strings that also become DOM ids. Use stable string ids, update the bound selected values and TypeScript comparisons, and keep ids and their <id>-panel ids unique on the page. -->
    <!-- TODO(df-migration tabset.aria-label): Add an aria-label or aria-labelledby that names this tab list for assistive technologies. -->
    <!-- TODO(df-migration tabset.appearance): [human] The legacy nav had no .nav-tabs class, so its look was customized; the new tabset always uses the DF tab style. Class bindings were kept; verify they still apply to the new markup. Check the result with your designer. -->
    <df-tabset [ngClass]="{ 'nav-justified': wide }">
      <!-- TODO(df-migration tabset.selection-events): (keydown.enter)="noop()" was removed. Move this logic to (selectedChange) or [canSelect] on the tabset. -->
      <df-tab id="a" label="A" [aria-label]="aLabel" aria-describedby="a-help">
        <ng-template dfTabContent>A content</ng-template>
      </df-tab>
      <!-- TODO(df-migration tabset.tab-attributes): [human] Legacy tab attributes were removed: [class.highlighted]="highlight", class="btn-sm". The new tab renders its own button; move test hooks, styles or behavior elsewhere if they are still needed. -->
      <df-tab id="b" label="B">
        <ng-template dfTabContent>B content</ng-template>
      </df-tab>
    </df-tabset>
    <p>Between the nav and its panels</p>
    <!-- TODO(df-migration tabset.outlet): This legacy outlet was not migrated because it has content, is inside a structural directive or block, or the nav has several outlets. Panels now render inside df-tabset; use [panelOutlet] with a df-tabset-outlet that the df-tabset can reference to render them here. -->
    <section *ngIf="ready" [ngbNavOutlet]="first"></section>

    <h2 id="second-title">Second</h2>
    <!-- TODO(df-migration tabset.keep-content): [human] destroyOnHide=false was mapped to keepContent. Retained panels are now created when first displayed instead of immediately; verify code that relies on hidden panels being initialized. -->
    <df-tabset aria-labelledby="second-title" [panelOutlet]="tabPanels">
      <df-tab id="c" keepContent label="C" [aria-describedby]="cHelpId">
        <ng-template dfTabContent>C content</ng-template>
      </df-tab>
    </df-tabset>
    <hr />
    <df-tabset-outlet #tabPanels />
  `,
  imports: [NgbNavModule, NgClass, NgIf, DfTab, DfTabContent, DfTabSet, DfTabSetOutlet]
})
export class EdgeTabsetComponent {
  ready = true;
  wide = false;
  highlight = false;
  aLabel = 'A tab';
  cHelpId = 'c-help';

  noop() {}
}
