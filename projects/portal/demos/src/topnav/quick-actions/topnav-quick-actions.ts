import { Component, inject } from '@angular/core';
import {
  DfAppContainer,
  DfTopNav,
  DfTopNavBrand,
  DfTopNavQuickActions,
  DfTopNavQuickActionButton,
  DfTopNavQuickActionButtonContent,
  DfTopNavQuickActionButtonIcon,
  DfTopNavQuickActionSearch,
  DfTopNavQuickActionThemePicker
} from '@design-factory/angular/topnav';
import { DfIcon } from '@design-factory/angular/icon';
import { DfInput, DfInputGroup } from '@design-factory/angular/input';
import { DfModal, DfModalBody, DfModalHeader } from '@design-factory/angular/modal';
import { DfDemoNotifications, DfDemoNotificationsService } from './notifications';
import { DfDemoUserAccount } from './user-account';

@Component({
  selector: 'df-demo-topnav-quick-actions',
  template: `
    <df-app-container>
      <df-topnav>
        <df-topnav-brand product="Design Factory" href="." />
        <df-topnav-quick-actions>
          <df-topnav-quick-action-search>
            <ng-template>
              <df-input-group>
                <df-icon class="fal fa-search" />
                <input dfInput type="search" placeholder="Search" aria-label="Search" />
              </df-input-group>
            </ng-template>
          </df-topnav-quick-action-search>
          <df-topnav-quick-action-button label="Support" icon="fa-question-circle" (act)="supportModal.open()" />
          <df-topnav-quick-action-button label="Notifications">
            <ng-template dfTopNavQuickActionButtonContent>
              <df-demo-notifications />
            </ng-template>
            <ng-template dfTopNavQuickActionButtonIcon>
              <span class="position-relative d-inline-flex">
                <df-icon class="fal fa-bell" />
                @if (notificationsCount() > 0) {
                  <span class="position-absolute top-0 start-100 translate-middle p-2 bg-danger rounded-circle">
                    <span class="visually-hidden">New notifications</span>
                  </span>
                }
              </span>
            </ng-template>
          </df-topnav-quick-action-button>
          <df-topnav-quick-action-button label="Login" icon="fa-user" appearance="primary">
            <ng-template dfTopNavQuickActionButtonContent>
              <df-demo-user-account />
            </ng-template>
          </df-topnav-quick-action-button>
          <df-topnav-quick-action-theme-picker
            [themeOptions]="[
              { themeMode: 'auto', icon: 'fa-circle-half-stroke' },
              { themeMode: 'light', icon: 'fa-sun-bright' },
              { themeMode: 'dark', icon: 'fa-moon-stars' }
            ]"
          />
        </df-topnav-quick-actions>
      </df-topnav>
      <main class="p-4 p-md-7">
        <h3>Content</h3>
        <p>Page content goes here</p>
      </main>
    </df-app-container>
    <df-modal #supportModal>
      <ng-template>
        <df-modal-header>
          <df-icon class="fal fa-question-circle" />
          Support
        </df-modal-header>
        <df-modal-body>
          <p>Do you have a question regarding Example Product?</p>
          <div>Please contact us through one of the below channels:</div>
          <ul>
            <li><a href="mailto:support@example.com">Email</a></li>
            <li><a href="https://example.com/forum" target="_blank">Support forum</a></li>
            <li>Check <a href="https://example.com/faq" target="_blank">Our FAQ</a></li>
          </ul>
        </df-modal-body>
      </ng-template>
    </df-modal>
  `,
  imports: [
    DfAppContainer,
    DfTopNav,
    DfTopNavBrand,
    DfTopNavQuickActions,
    DfTopNavQuickActionButton,
    DfTopNavQuickActionButtonContent,
    DfTopNavQuickActionButtonIcon,
    DfTopNavQuickActionSearch,
    DfTopNavQuickActionThemePicker,
    DfIcon,
    DfInput,
    DfInputGroup,
    DfModal,
    DfModalBody,
    DfModalHeader,
    DfDemoNotifications,
    DfDemoUserAccount
  ]
})
export class DfDemoTopNavQuickActions {
  readonly notificationsCount = inject(DfDemoNotificationsService).count;
}
