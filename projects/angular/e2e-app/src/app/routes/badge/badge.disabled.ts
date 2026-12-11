import { Component } from '@angular/core';
import { DfBadge } from '@design-factory/angular/badge';
import { DfButton } from '@design-factory/angular/button';
import {
  DfCardBody,
  DfCardButton,
  DfCardHeader,
  DfCardLink,
  DfCardRadio,
  DfCardRadioGroup
} from '@design-factory/angular/card';
import { DfTab, DfTabContent, DfTabLabel, DfTabSet } from '@design-factory/angular/tabset';

@Component({
  selector: 'app-df-badge-disabled',
  imports: [
    DfBadge,
    DfButton,
    DfCardBody,
    DfCardButton,
    DfCardHeader,
    DfCardLink,
    DfCardRadio,
    DfCardRadioGroup,
    DfTab,
    DfTabContent,
    DfTabLabel,
    DfTabSet
  ],
  styleUrls: ['./badge.demo.scss'],
  template: `
    <div id="df-badge-disabled" class="demo-container">
      <section class="demo-group">
        <div class="demo-cell">
          <button dfCardButton disabled>
            <df-card-header>Card button</df-card-header>
            <df-card-body>
              <span class="demo-badges">
                <df-badge type="success">Solid</df-badge>
                <df-badge type="success" appearance="dot">Dot</df-badge>
              </span>
            </df-card-body>
          </button>
        </div>
        <div class="demo-cell">
          <a dfCardLink href="/badge/disabled" disabled>
            <df-card-header>Card link</df-card-header>
            <df-card-body>
              <span class="demo-badges">
                <df-badge type="success">Solid</df-badge>
                <df-badge type="success" appearance="dot">Dot</df-badge>
              </span>
            </df-card-body>
          </a>
        </div>
        <div class="demo-cell">
          <df-card-radio-group aria-label="Card radio" [disabled]="true">
            <df-card-radio value="radio">
              <df-card-header>Card radio</df-card-header>
              <df-card-body>
                <span class="demo-badges">
                  <df-badge type="success">Solid</df-badge>
                  <df-badge type="success" appearance="dot">Dot</df-badge>
                </span>
              </df-card-body>
            </df-card-radio>
          </df-card-radio-group>
        </div>
        <div class="demo-cell">
          <button dfButton variant="primary" appearance="outline" disabled>
            Button
            <df-badge type="success">Solid</df-badge>
            <df-badge type="success" appearance="dot">Dot</df-badge>
          </button>
        </div>
      </section>

      <section class="demo-group">
        <div class="demo-cell">
          <df-tabset aria-label="Tabset">
            <df-tab label="Tab">
              <ng-template dfTabContent>Tab content</ng-template>
            </df-tab>
            <df-tab disabled>
              <ng-template dfTabLabel>
                Disabled tab
                <df-badge type="success">Solid</df-badge>
                <df-badge type="success" appearance="dot">Dot</df-badge>
              </ng-template>
              <ng-template dfTabContent>Disabled tab content</ng-template>
            </df-tab>
          </df-tabset>
        </div>
      </section>
    </div>
  `
})
export class DfBadgeDisabled {}
