import { DfTagButton } from '@design-factory/angular/tag';
import { Component } from '@angular/core';

@Component({
  selector: 'app-tag-button-badge',
  template: `
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <df-tag-button aria-label="Filter" (click)="select()">Filter</df-tag-button>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.appearance-changed): [human] Tags have no solid appearance, so this solid badge is now soft. Review the visual change, or use df-badge for a read-only solid label. -->
    <!-- TODO(df-migration badge.aria-label-review): aria-label was generated from the badge text. Localize it and describe the action, for example "Filter. Press Enter to select". -->
    <df-tag-button (click)="select()" type="success" aria-label="Enter">Enter</df-tag-button>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.appearance-changed): [human] Tags have no solid appearance, so this solid badge is now soft. Review the visual change, or use df-badge for a read-only solid label. -->
    <!-- TODO(df-migration badge.aria-label-review): aria-label was generated from the badge text. Localize it and describe the action, for example "Filter. Press Enter to select". -->
    <df-tag-button (click)="select()" type="neutral" disabled aria-label="Disabled">Disabled</df-tag-button>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <df-tag-button aria-label="Outline" (click)="select()" type="danger" size="lg" appearance="outline">Space only</df-tag-button>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.size-changed): [human] Tags only support the md and lg sizes, so the legacy size was mapped to the closest one. Review the visual change. -->
    <!-- TODO(df-migration badge.key-handler): Removed key handlers: (keyup)="onKey($event)". df-tag-button handles Enter and Space and emits (click). Move any other key logic to (click) or remove it. -->
    <df-tag-button [aria-label]="label" (click)="select()" type="warning">Custom keys</df-tag-button>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.size-changed): [human] Tags only support the md and lg sizes, so the legacy size was mapped to the closest one. Review the visual change. -->
    <!-- TODO(df-migration badge.aria-label-review): aria-label was generated from the badge text. Localize it and describe the action, for example "Filter. Press Enter to select". -->
    <df-tag-button (click)="select()" type="tip" size="lg" [disabled]="!!(disabled)" aria-label="Bound disabled">Bound disabled</df-tag-button>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.light-color): [human] The legacy light color is not supported and was mapped to type="neutral". Use type="white" on dark surfaces. -->
    <!-- TODO(df-migration badge.rounded-pill): [human] The rounded-pill shape is not supported and the class was removed. Review the visual change. -->
    <df-tag-button aria-label="Light" (click)="select()" type="neutral">Light</df-tag-button>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.custom-styles): [human] Custom classes were kept on the tag host. Check that they still apply to the new component. -->
    <df-tag-button class="custom-tag" aria-label="Icon" (click)="select()" type="chromatic1"><span class="fa-light fa-check"></span>Icon</df-tag-button>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.missing-aria-label): aria-label is required. Add a localized label that names the value and describes the action, for example "Filter. Press Enter to select". -->
    <df-tag-button (click)="select()">{{ name }}</df-tag-button>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <df-tag-button [disabled]="disabled" aria-label="Kept" (click)="select()">Kept disabled</df-tag-button>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.aria-label-review): aria-label was generated from the badge text. Localize it and describe the action, for example "Filter. Press Enter to select". -->
    <df-tag-button
      (click)="select()" type="success" appearance="outline" aria-label="Say &quot;hi&quot;"
    >
      Say "hi"
    </df-tag-button>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.aria-label-review): aria-label was generated from the badge text. Localize it and describe the action, for example "Filter. Press Enter to select". -->
    <df-tag-button (click)="select()" type="success" aria-label="Native">Native</df-tag-button>
    <!-- TODO(df-migration badge.tag-review): The legacy native button had no type, so it submitted its parent form; df-tag-button never submits a form. This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <df-tag-button aria-label="Native without type" (click)="select()" appearance="outline" disabled>No type</df-tag-button>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <df-tag-button [aria-label]='label + " tag"' (click)='go("x")'>Quoted</df-tag-button>
    <df-tag-button aria-label="Migrated" (click)="select()">Already migrated</df-tag-button>
  `,
  imports: [DfTagButton]
})
export class TagButtonBadgeComponent {
  disabled = false;
  label = 'Label';
  name = 'Name';
  select() {}
  go(target: string) {}
  onKey(event: KeyboardEvent) {}
}
