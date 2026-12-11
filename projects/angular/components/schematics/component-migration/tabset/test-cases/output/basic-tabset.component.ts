import { DfTab, DfTabContent, DfTabLabel, DfTabSet } from '@design-factory/angular/tabset';
import { Component } from '@angular/core';

@Component({
  selector: 'app-basic-tabset',
  template: `
    <df-tabset [(selected)]="active" aria-label="Basic tabs">
      <df-tab id="first" label="First">
        <ng-template dfTabContent>
          <p>First content</p>
        </ng-template>
      </df-tab>
      <df-tab id="second" [disabled]="secondDisabled" [label]="secondLabel">
        <ng-template dfTabContent>Second content</ng-template>
      </df-tab>
      <df-tab id="third">
        <ng-template dfTabLabel><ng-container i18n="@@thirdTab">Third tab</ng-container></ng-template>
        <ng-template dfTabContent>Third content</ng-template>
      </df-tab>
      <df-tab id="fourth" disabled>
        <ng-template dfTabLabel><i class="fa-solid fa-star" aria-hidden="true"></i> Starred</ng-template>
        <ng-template dfTabContent>Fourth content</ng-template>
      </df-tab>
    </df-tabset>

    <!-- TODO(df-migration tabset.ids): Tab ids are now strings that also become DOM ids. Use stable string ids, update the bound selected values and TypeScript comparisons, and keep ids and their <id>-panel ids unique on the page. -->
    <df-tabset [selected]="activeNumber" (selectedChange)="activeNumber = $event" [aria-label]="numbersLabel" i18n-aria-label>
      <df-tab id="1" label="One">
        <ng-template dfTabContent>One content</ng-template>
      </df-tab>
      <df-tab id="2" label="Two">
        <ng-template dfTabContent>Two content</ng-template>
      </df-tab>
    </df-tabset>
  `,
  imports: [DfTab, DfTabContent, DfTabLabel, DfTabSet]
})
export class BasicTabsetComponent {
  active = 'first';
  activeNumber = 1;
  secondDisabled = false;
  secondLabel = 'Second';
  numbersLabel = 'Numbers';
}
