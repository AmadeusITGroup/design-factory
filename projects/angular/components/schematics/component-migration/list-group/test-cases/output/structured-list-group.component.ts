import { Component } from '@angular/core';
import { DfListGroup, DfListGroupItem, DfListGroupItemButton, DfListGroupItemContent, DfListGroupItemDescription, DfListGroupItemLink, DfListGroupItemTitle, DfListGroupItemTrailing } from '@design-factory/angular/list-group';

@Component({
  selector: 'app-structured-list-group',
  template: `
    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <ul dfListGroup>
      <li dfListGroupItem>
        <df-list-group-item-content>Inbox</df-list-group-item-content>
        <df-list-group-item-trailing><span class="badge bg-primary rounded-pill">14</span></df-list-group-item-trailing>
      </li>
      <li dfListGroupItem>
        <df-list-group-item-content>{{ name }}</df-list-group-item-content>
        <df-list-group-item-trailing><small>{{ date }}</small></df-list-group-item-trailing>
      </li>
    </ul>

    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <div dfListGroup>
      <button dfListGroupItem>
        <df-list-group-item-content>
          <df-list-group-item-title>Title</df-list-group-item-title>
          <df-list-group-item-description>Description</df-list-group-item-description>
        </df-list-group-item-content>
      </button>
      <a href="/a" dfListGroupItem>
        <df-list-group-item-content>
          <df-list-group-item-title>Title</df-list-group-item-title>
          <df-list-group-item-description>Description</df-list-group-item-description>
        </df-list-group-item-content>
      </a>
      <div dfListGroupItem>
        <df-list-group-item-content>
          <df-list-group-item-title><h6>{{ title }}</h6></df-list-group-item-title>
          <df-list-group-item-description>{{ description }}</df-list-group-item-description>
        </df-list-group-item-content>
      </div>
    </div>

    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <div dfListGroup>
      <a href="/b" dfListGroupItem>
        <df-list-group-item-content>
          <df-list-group-item-title>Title</df-list-group-item-title>
          <df-list-group-item-description>Description</df-list-group-item-description>
        </df-list-group-item-content>
        <df-list-group-item-trailing><small>3 days ago</small></df-list-group-item-trailing>
      </a>
      <div dfListGroupItem>
        <df-list-group-item-content>
          <df-list-group-item-title><h5>Only title</h5></df-list-group-item-title>
        </df-list-group-item-content>
        <df-list-group-item-trailing><df-badge>New</df-badge></df-list-group-item-trailing>
      </div>
    </div>

    <!-- TODO(df-migration list-group.review): This list group was migrated automatically. Verify structure, spacing, and item states. Items that kept their legacy list-group-item markup lost the Bootstrap list group variables and render unstyled until they are migrated. -->
    <ul dfListGroup>
      <li id="extra" dfListGroupItem>
        <df-list-group-item-content>One</df-list-group-item-content>
        <df-list-group-item-trailing><small>x</small></df-list-group-item-trailing>
      </li>
      <!-- TODO(df-migration list-group.structured-content): This row uses layout utilities that cannot be converted automatically. Rebuild it with df-list-group-item-content (title, description) and df-list-group-item-trailing; see guide. -->
      <li class="d-flex justify-content-between" dfListGroupItem>
        @if (show) {
        <span>One</span>
        }
        <small>x</small>
      </li>
      <!-- TODO(df-migration list-group.structured-content): This row uses layout utilities that cannot be converted automatically. Rebuild it with df-list-group-item-content (title, description) and df-list-group-item-trailing; see guide. -->
      <li class="d-flex gap-2" dfListGroupItem>
        <span>Icon</span>
        <span>Text</span>
      </li>
      <!-- TODO(df-migration list-group.structured-content): This row uses layout utilities that cannot be converted automatically. Rebuild it with df-list-group-item-content (title, description) and df-list-group-item-trailing; see guide. -->
      <li dfListGroupItem>
        <h5 class="fw-bold">Title</h5>
        <p>Description</p>
      </li>
      <!-- TODO(df-migration list-group.structured-content): This row uses layout utilities that cannot be converted automatically. Rebuild it with df-list-group-item-content (title, description) and df-list-group-item-trailing; see guide. -->
      <li dfListGroupItem>
        <h5 class="mb-1">Title</h5>
        <p>Description</p>
        <small>Footer</small>
      </li>
      <li dfListGroupItem>Plain text</li>
    </ul>
  `,
  imports: [DfListGroup, DfListGroupItem, DfListGroupItemButton, DfListGroupItemContent, DfListGroupItemDescription, DfListGroupItemLink, DfListGroupItemTitle, DfListGroupItemTrailing]
})
export class StructuredListGroupComponent {
  name = 'Name';
  date = 'Today';
  title = 'Title';
  description = 'Description';
  show = true;
}
