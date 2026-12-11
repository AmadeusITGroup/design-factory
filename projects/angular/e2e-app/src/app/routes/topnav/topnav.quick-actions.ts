import { Component, input } from '@angular/core';
import { DfIcon } from '@design-factory/angular/icon';
import { DfInput, DfInputGroup } from '@design-factory/angular/input';
import {
  DfAppContainer,
  DfTopNav,
  DfTopNavBrand,
  DfTopNavQuickActions,
  DfTopNavQuickActionButton,
  DfTopNavQuickActionButtonContent,
  DfTopNavQuickActionSearch,
  DfTopNavQuickActionThemePicker
} from '@design-factory/angular/topnav';

@Component({
  template: `
    <df-app-container>
      <df-topnav>
        <df-topnav-brand product="Design Factory" />
        <df-topnav-quick-actions>
          @if (!removeSearch()) {
            <df-topnav-quick-action-search>
              <ng-template>
                <df-input-group>
                  <df-icon class="fal fa-search" />
                  <input dfInput type="search" placeholder="Search" aria-label="Search" />
                </df-input-group>
              </ng-template>
            </df-topnav-quick-action-search>
          }
          <df-topnav-quick-action-button label="Support" icon="fa-question-circle">
            <ng-template dfTopNavQuickActionButtonContent>
              <button type="button">Contact support</button>
            </ng-template>
          </df-topnav-quick-action-button>
          <df-topnav-quick-action-button label="Notifications" icon="fa-bell" disabled />
          <df-topnav-quick-action-button label="Login" icon="fa-user" appearance="primary" />
          @if (!removeThemePicker()) {
            <df-topnav-quick-action-theme-picker
              [themeOptions]="[
                { themeMode: 'auto', icon: 'fa-circle-half-stroke' },
                { themeMode: 'light', icon: 'fa-sun-bright' },
                { themeMode: 'dark', icon: 'fa-moon-stars' }
              ]"
            />
          }
        </df-topnav-quick-actions>
      </df-topnav>
      <main class="main-content">Content</main>
    </df-app-container>
  `,
  imports: [
    DfAppContainer,
    DfIcon,
    DfInput,
    DfInputGroup,
    DfTopNav,
    DfTopNavBrand,
    DfTopNavQuickActions,
    DfTopNavQuickActionButton,
    DfTopNavQuickActionButtonContent,
    DfTopNavQuickActionSearch,
    DfTopNavQuickActionThemePicker
  ],
  styles: `
    .main-content {
      padding: var(--df-spacing-4);
      @media (min-width: 768px) {
        padding: var(--df-spacing-7);
      }
    }
  `
})
export class TopNavQuickActions {
  readonly removeSearch = input(false);
  readonly removeThemePicker = input(false);
}
