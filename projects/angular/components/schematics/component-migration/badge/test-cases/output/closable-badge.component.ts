import { DfTag } from '@design-factory/angular/tag';
import { Component } from '@angular/core';

@Component({
  selector: 'app-closable-badge',
  template: `
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <df-tag aria-label="Paris" (closeRequested)="remove()">
      Paris
    </df-tag>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.appearance-changed): [human] Tags have no solid appearance, so this solid badge is now soft. Review the visual change, or use df-badge for a read-only solid label. -->
    <!-- TODO(df-migration badge.aria-label-review): aria-label was reused from the close button label. Localize it and describe the action, for example "Paris. Press Delete to remove". -->
    <df-tag type="success" aria-label="Remove Madrid" (closeRequested)="remove()">Madrid</df-tag>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.aria-label-review): aria-label was reused from the close button label. Localize it and describe the action, for example "Paris. Press Delete to remove". -->
    <df-tag type="danger" size="lg" appearance="outline" [aria-label]="removeLabel" (closeRequested)="remove()">
      Rome
    </df-tag>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.size-changed): [human] Tags only support the md and lg sizes, so the legacy size was mapped to the closest one. Review the visual change. -->
    <!-- TODO(df-migration badge.close-handler): The close handler (click)="remove($event)" uses $event. df-tag emits (closeRequested) without an event and does not bubble the close click. Update the handler or remove it. -->
    <!-- TODO(df-migration badge.aria-label-review): aria-label was generated from the badge text. Localize it and describe the action, for example "Paris. Press Delete to remove". -->
    <df-tag type="warning" aria-label="Oslo" (closeRequested)="remove($event)">Oslo</df-tag>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.appearance-changed): [human] Tags have no solid appearance, so this solid badge is now soft. Review the visual change, or use df-badge for a read-only solid label. -->
    <!-- TODO(df-migration badge.light-color): [human] The legacy light color is not supported and was mapped to type="neutral". Use type="white" on dark surfaces. -->
    <!-- TODO(df-migration badge.rounded-pill): [human] The rounded-pill shape is not supported and the class was removed. Review the visual change. -->
    <!-- TODO(df-migration badge.missing-aria-label): aria-label is required. Add a localized label that names the value and describes the action, for example "Paris. Press Delete to remove". -->
    <df-tag type="neutral" (closeRequested)="remove()">{{ name }}</df-tag>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <df-tag aria-label="Lima" type="tip" disabled (closeRequested)="remove()">Lima</df-tag>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <df-tag aria-label="Kyiv" type="neutral" disabled (closeRequested)="remove()">Kyiv</df-tag>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <df-tag [aria-label]="label" type="neutral" [disabled]="disabled" (closeRequested)="remove()">Bern</df-tag>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.size-changed): [human] Tags only support the md and lg sizes, so the legacy size was mapped to the closest one. Review the visual change. -->
    <!-- TODO(df-migration badge.custom-styles): [human] Custom classes were kept on the tag host. Check that they still apply to the new component. -->
    <df-tag class="custom-tag" aria-label="Icon" type="chromatic1" size="lg" (closeRequested)="remove()"><span class="fa-light fa-check"></span>Icon</df-tag>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.key-handler): Removed key handlers: (keyup)="onKey($event)". df-tag handles Delete and Backspace and emits (closeRequested). Move any other key logic or remove it. -->
    <df-tag aria-label="Keys" (closeRequested)="remove()">Keys</df-tag>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.close-handler): The close handler (click)="$event.stopPropagation()" only stopped propagation and was removed. df-tag emits (closeRequested) without an event and does not bubble the close click. Update the handler or remove it. -->
    <df-tag aria-label="Stop">Stop</df-tag>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.close-handler): The close handler (click)="disabled ? $event.stopPropagation() : remove()" uses $event. df-tag emits (closeRequested) without an event and does not bubble the close click. Update the handler or remove it. -->
    <df-tag aria-label="Guard" (closeRequested)="disabled ? $event.stopPropagation() : remove()">Guard</df-tag>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <df-tag
      aria-label="Multi-line" type="success" appearance="outline" (closeRequested)="remove()"
    >
      Say "hi"
    </df-tag>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <!-- TODO(df-migration badge.aria-label-review): aria-label was reused from the close button label. Localize it and describe the action, for example "Paris. Press Delete to remove". -->
    <df-tag [disabled]='!!(name === "x")' [aria-label]='"Remove " + name' (closeRequested)='removeItem("a")'>Quoted</df-tag>
    <!-- TODO(df-migration badge.tag-review): This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers. -->
    <df-tag aria-label="New York" (closeRequested)="removeItem('New  York')">New York</df-tag>
    <df-tag aria-label="Migrated" (closeRequested)="remove()">Already migrated</df-tag>
  `,
  imports: [DfTag]
})
export class ClosableBadgeComponent {
  disabled = false;
  label = 'Label';
  name = 'Name';
  removeLabel = 'Remove';
  remove(event?: Event) {}
  removeItem(item: string) {}
  onKey(event: KeyboardEvent) {}
}
