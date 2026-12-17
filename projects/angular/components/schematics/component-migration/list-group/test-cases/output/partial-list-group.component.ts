import { Component } from '@angular/core';
import { DfListGroup, DfListGroupItem, DfListGroupItemButton } from '@design-factory/angular/list-group';

@Component({
  selector: 'app-partial-list-group',
  template: `
    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <!-- TODO(df-migration list-group.utility-overrides): Spacing/border utilities (px-0, p-0, border-0, rounded-0) were kept on the list group or its items. Verify they are still needed with dfListGroup, and prefer borderless where applicable. -->
    <ul dfListGroup>
      <li dfListGroupItem>Plain</li>
      <!-- TODO(df-migration list-group.form-rows): This item contains form controls (checkbox/radio). dfListGroupItem has no form-row support: migrate it when the intent is clear (see guide), otherwise leave this TODO. -->
      <li class="list-group-item"><input type="checkbox" /> Checkbox</li>
      <!-- TODO(df-migration list-group.contextual-color): [human] Contextual list-group-item-* colors have no dfListGroupItem equivalent. Reassess the design and migrate manually. -->
      <li class="list-group-item list-group-item-danger">Danger</li>
      <!-- TODO(df-migration list-group.keyboard): This item has custom keyboard handling or tabindex. Verify keyboard behavior, then migrate it when the intent is clear (see guide), otherwise leave this TODO. -->
      <li class="list-group-item" (keydown.enter)="go()">Keyboard</li>
      <button dfListGroupItem>Plain button</button>
      <!-- TODO(df-migration list-group.custom-item-host): dfListGroupItem only supports li, div, a and button hosts, so this list-group-item was kept. Wrap it in an li or div with dfListGroupItem and remove the legacy class. Leave this TODO if the host styles itself or CSS targets this element; see guide. -->
      <span class="list-group-item">Span host</span>
      <!-- TODO(df-migration list-group.structured-content): This row uses layout utilities that cannot be converted automatically. Rebuild it with df-list-group-item-content (title, description) and df-list-group-item-trailing; see guide. -->
      <li dfListGroupItem>
        <div class="d-flex">
          <!-- TODO(df-migration list-group.nested-item): This list-group-item is nested inside another list group item and was kept. It usually only borrows item padding or borders: remove the class or replace it with utilities. Leave this TODO if the intent is unclear; see guide. -->
          <app-row class="flex-grow-1 list-group-item border-0"></app-row>
        </div>
      </li>
      <!-- TODO(df-migration list-group.structured-content): This row uses layout utilities that cannot be converted automatically. Rebuild it with df-list-group-item-content (title, description) and df-list-group-item-trailing; see guide. -->
      <li class="d-flex justify-content-between" dfListGroupItem>
        <!-- TODO(df-migration list-group.nested-item): This list-group-item is nested inside another list group item and was kept. It usually only borrows item padding or borders: remove the class or replace it with utilities. Leave this TODO if the intent is unclear; see guide. -->
        <span class="list-group-item">Nested leading</span>
        <span class="badge">1</span>
      </li>
    </ul>
  `,
  imports: [DfListGroup, DfListGroupItem, DfListGroupItemButton]
})
export class PartialListGroupComponent {
  go() {}
}
