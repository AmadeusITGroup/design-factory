import { DfButton } from '@design-factory/angular/button';
import { Component } from '@angular/core';

@Component({
  selector: 'app-skipped-button',
  template: `
    <button class="df-btn-primary-mirror" type="button">Not counted without btn base class</button>
    <!-- TODO(df-migration button.unsupported-static-classes): [human] Static legacy button classes were not migrated automatically. Convert this button manually. -->
    <button class="btn btn-success" type="button">Unsupported static button</button>
    <!-- TODO(df-migration button.unsupported-static-classes): [human] Static legacy button classes were not migrated automatically. Convert this button manually. -->
    <button class="btn btn-success" [class.btn-lg]="large" type="button">Unsupported dynamic button</button>
    <!-- TODO(df-migration button.card-pattern): [human] This button is used as a selectable card and was skipped by the deterministic migration. -->
    <button class="card btn btn-outline-primary" dfManageCardSelectable type="button">Selectable card button</button>
    <!-- TODO(df-migration button.link-pattern): [human] This button uses legacy btn-link styling. It probably maps to appearance="text", but btn-link is no longer supported by DF. -->
    <button class="btn btn-link" type="button">Link style button</button>
    <!-- TODO(df-migration button.non-native-icon-only-pattern): [human] This icon-only legacy button uses a non-native host and was not migrated automatically. Verify whether it should become an interactive button. -->
    <span class="btn btn-outline-primary df-btn-icononly {{ icon }} mt-n2"></span>
    <!-- TODO(df-migration button.non-native-button-pattern): [human] This legacy button uses a non-native host and was skipped by the deterministic migration. -->
    <span class="btn btn-outline-primary" role="button">Non-native button</span>
    <!-- TODO(df-migration button.link-pattern): [human] This button uses legacy btn-link styling. It probably maps to appearance="text", but btn-link is no longer supported by DF. -->
    <!-- TODO(df-migration button.non-native-button-pattern): [human] This legacy button uses a non-native host and was skipped by the deterministic migration. -->
    <div class="btn btn-link" role="button">Non-native div button</div>
    <!-- TODO(df-migration button.trigger-click-pattern): [human] This legacy button-like trigger uses dfTriggerClick and was skipped by the deterministic migration. -->
    <span class="btn btn-outline-primary align-baseline" role="button" dfTriggerClick>Upload</span>
    <!-- TODO(df-migration button.dropdown-pattern): [human] This button is part of a dropdown and should be handled by the dropdown migration. -->
    <button class="btn btn-primary" ngbDropdownToggle type="button">Dropdown toggle button</button>
    <!-- TODO(df-migration button.dropdown-pattern): [human] This button is part of a dropdown and should be handled by the dropdown migration. -->
    <button class="btn btn-outline-primary dropdown-toggle" type="button">Dropdown class button</button>
    <div ngbDropdown>
      <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
      <button dfButton>Dropdown child button</button>
      <!-- TODO(df-migration button.dropdown-pattern): [human] This button is part of a dropdown and should be handled by the dropdown migration. -->
      <button class="btn btn-primary" ngbDropdownItem type="button">Dropdown item button</button>
    </div>
    <div class="btn-group">
      <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
      <button dfButton>Grouped button</button>
      <!-- TODO(df-migration button.review): This button was migrated automatically. Verify behavior and visual appearance. -->
      <button dfButton variant="neutral" appearance="outline">Grouped neutral button</button>
    </div>
    <input class="btn-check" id="choice-a" type="radio" />
    <!-- TODO(df-migration button.non-native-button-pattern): [human] This legacy button uses a non-native host and was skipped by the deterministic migration. -->
    <label class="btn btn-outline-primary" for="choice-a">Radio button label</label>
    <button dfButton>Already migrated button</button>
    <button [class]="buttonClasses" type="button">Dynamic button</button>
    <!-- TODO(df-migration button.dynamic-class): Dynamic button classes were not migrated. Check whether they still target legacy button classes. -->
    <!-- TODO(df-migration button.dynamic-legacy-class): Dynamic legacy button class binding was not migrated. Convert it to button input logic. -->
    <button class="btn w-50" [class.btn-primary]="primary" [class.btn-outline-primary]="!primary" type="button">Dynamic legacy button</button>
  `,
  imports: [DfButton]
})
export class SkippedButtonComponent {
  large = true;
  primary = true;
}
