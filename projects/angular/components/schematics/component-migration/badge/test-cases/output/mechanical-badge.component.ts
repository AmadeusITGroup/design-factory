import { DfBadge } from '@design-factory/angular/badge';
import { Component } from '@angular/core';

@Component({
  selector: 'app-mechanical-badge',
  template: `
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge type="success">Success</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge>Info</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge type="warning">Warning</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge type="danger">Danger</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge type="neutral">Neutral</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge type="tip">Tip</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge type="chromatic1">Chromatic 1</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge type="chromatic2">Chromatic 2</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge type="white">White</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge type="warning" appearance="dot">Dot</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge appearance="dot">Default dot</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge type="danger" size="sm">Small</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge type="success" size="lg">Large</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge>Default</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge type="danger"><span class="fa-light fa-minus-octagon"></span>Error</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge type="success"><i></i>Icon only class</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge class="custom-class ms-2" id="qa-badge" data-qa="badge" [title]="title" type="neutral">Custom</df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge
      [attr.aria-label]="label" type="tip" size="sm"
    >
      Multi-line
    </df-badge>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge type="success">Outer 
<!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
<df-badge><span class="fa-light fa-check"></span>Inner</df-badge></df-badge>
    <df-badge type="info">Already migrated</df-badge>
  `,
  styleUrl: './mechanical-badge.component.scss',
  imports: [DfBadge]
})
export class MechanicalBadgeComponent {
  title = 'Title';
  label = 'Label';
}
