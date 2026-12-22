import { booleanAttribute, Component, input, model, output } from '@angular/core';
import { DfIcon } from '@design-factory/angular/icon';
import { DfInput, DfInputGroup } from '@design-factory/angular/input';
import {
  DfTopNav,
  DfTopNavBrand,
  DfTopNavQuickActionButton,
  DfTopNavQuickActionButtonIcon,
  DfTopNavQuickActions,
  DfTopNavQuickActionSearch
} from '@design-factory/angular/topnav';

@Component({
  selector: 'df-demo-ui-shell-topnav',
  imports: [
    DfIcon,
    DfInput,
    DfInputGroup,
    DfTopNav,
    DfTopNavBrand,
    DfTopNavQuickActionButton,
    DfTopNavQuickActionButtonIcon,
    DfTopNavQuickActions,
    DfTopNavQuickActionSearch
  ],
  styles: `
    :host {
      display: contents;
    }

    .avatar {
      width: 2rem;
      height: 2rem;
      font-size: var(--df-typo-sizing-small);
      font-weight: var(--df-typo-weight-medium);
      color: var(--df-color-primary-soft-default-foreground);
      background-color: var(--df-color-primary-soft-default-background);
    }
  `,
  template: `
    <df-topnav [showToggle]="showToggle()" [(navExpanded)]="navExpanded">
      <df-topnav-brand [product]="product()" [module]="module()" href="." />
      <df-topnav-quick-actions>
        <df-topnav-quick-action-search>
          <ng-template>
            <df-input-group>
              <df-icon class="fal fa-search" />
              <input dfInput type="search" placeholder="Search" aria-label="Search" />
            </df-input-group>
          </ng-template>
        </df-topnav-quick-action-search>
        <df-topnav-quick-action-button label="Locate" icon="fa-crosshairs" />
        <df-topnav-quick-action-button label="Applications" icon="fa-grid" />
        @if (showAiAction()) {
          <df-topnav-quick-action-button label="AI Assistant" icon="fa-sparkles" (act)="aiPanelToggle.emit()" />
        }
        <df-topnav-quick-action-button label="Help" icon="fa-question-circle" />
        <df-topnav-quick-action-button label="Notifications" icon="fa-bell" />
        <df-topnav-quick-action-button label="User account">
          <ng-template dfTopNavQuickActionButtonIcon>
            <span
              class="avatar d-inline-flex align-items-center justify-content-center rounded-circle"
              aria-hidden="true"
              >DF</span
            >
          </ng-template>
        </df-topnav-quick-action-button>
      </df-topnav-quick-actions>
    </df-topnav>
  `
})
export class UiShellTopnav {
  readonly product = input('Product name');
  readonly module = input('Module name');
  /** Displays the burger button that toggles the side navigation */
  readonly showToggle = input(false, { transform: booleanAttribute });
  readonly navExpanded = model(false);
  readonly showAiAction = input(true, { transform: booleanAttribute });
  readonly aiPanelToggle = output();
}
