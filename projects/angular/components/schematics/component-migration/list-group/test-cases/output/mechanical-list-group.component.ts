import { Component } from '@angular/core';
import { DfListGroup, DfListGroupItem, DfListGroupItemButton, DfListGroupItemLink } from '@design-factory/angular/list-group';

@Component({
  selector: 'app-mechanical-list-group',
  template: `
    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <ul dfListGroup>
      <li dfListGroupItem>One</li>
      <li dfListGroupItem>Two</li>
    </ul>

    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <ol dfListGroup borderless>
      <li dfListGroupItem>One</li>
    </ol>

    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <!-- TODO(df-migration list-group.size-variant): [human] Legacy df-list-group-sm/df-list-group-lg has no equivalent; size variants were removed. -->
    <ul dfListGroup>
      <li dfListGroupItem>Small</li>
    </ul>

    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <!-- TODO(df-migration list-group.size-variant): [human] Legacy df-list-group-sm/df-list-group-lg has no equivalent; size variants were removed. -->
    <!-- TODO(df-migration list-group.utility-overrides): Spacing/border utilities (px-0, p-0, border-0, rounded-0) were kept on the list group or its items. Verify they are still needed with dfListGroup, and prefer borderless where applicable. -->
    <ul class="px-0" dfListGroup borderless>
      <li dfListGroupItem>Large</li>
    </ul>

    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <div dfListGroup>
      <button dfListGroupItem>Action</button>
      <button type="submit" [disabled]="busy" dfListGroupItem>Submit</button>
      <a href="/home" dfListGroupItem>Link</a>
    </div>

    <!-- TODO(df-migration list-group.dynamic-classes): The list group classes are bound dynamically ([ngClass]/[class]/[class.*]) and cannot be migrated automatically. Replace them manually with dfListGroup; see guide. -->
    <ul [class.list-group]="isGroup">
      <li class="list-group-item">Bound</li>
    </ul>

    <!-- TODO(df-migration list-group.dynamic-classes): The list group classes are bound dynamically ([ngClass]/[class]/[class.*]) and cannot be migrated automatically. Replace them manually with dfListGroup; see guide. -->
    <ul [ngClass]="'list-group ' + extra">
      <li class="list-group-item">Bound</li>
    </ul>

    <!-- TODO(df-migration list-group.dynamic-classes): The list group classes are bound dynamically ([ngClass]/[class]/[class.*]) and cannot be migrated automatically. Replace them manually with dfListGroup; see guide. -->
    <ul [class]="'list-group'">
      <li class="list-group-item">
        Nested
        <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
        <ul dfListGroup>
          <li dfListGroupItem>Inner</li>
        </ul>
      </li>
    </ul>

    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <ul dfListGroup>
      <li class="{{ active ? 'fw-bold' : '' }}" dfListGroupItem>Interpolated</li>
    </ul>

    <ul class="not-a-group">
      <!-- TODO(df-migration list-group.orphan-item): This list group item is not inside a list group in this template; its group is usually in a parent template. Find that group and make sure it is migrated to dfListGroup too; see guide. -->
      <li dfListGroupItem>Item only</li>
    </ul>
    <div class="list-group-flush"></div>
  `,
  imports: [DfListGroup, DfListGroupItem, DfListGroupItemButton, DfListGroupItemLink]
})
export class MechanicalListGroupComponent {
  busy = false;
  active = false;
  isGroup = true;
  extra = 'x';
}
