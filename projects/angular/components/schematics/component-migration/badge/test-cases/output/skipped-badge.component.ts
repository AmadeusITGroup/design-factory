import { DfBadge } from '@design-factory/angular/badge';
import { Component } from '@angular/core';

@Component({
  selector: 'app-skipped-badge',
  template: `
    <!-- TODO(df-migration badge.interactive-closable): The badge has a span[role="button"] primary action and a separate close button. The badge has a primary action and a separate close action, which no new component supports. Choose df-tag (closable label) or df-tag-button (primary action) and move the other action elsewhere. -->
    <span class="badge bg-info df-closable" role="group">
      <span role="button" tabindex="0" (click)="open()">Open</span>
      <button type="button" (click)="remove()">x</button>
    </span>
    <!-- TODO(df-migration badge.interactive-closable): The closable badge also has role="button" or a (click) handler on its host. The badge has a primary action and a separate close action, which no new component supports. Choose df-tag (closable label) or df-tag-button (primary action) and move the other action elsewhere. -->
    <span class="badge bg-info df-closable" (click)="open()">
      Click and close
      <button type="button" (click)="remove()">x</button>
    </span>
    <!-- TODO(df-migration badge.native-interactive-host): The badge is a native link. df-tag-button has no link, form or button variant semantics: keep the host without badge classes (with a df-badge inside if needed), or move the action to a df-tag-button (click) handler. -->
    <a class="badge bg-info" href="#">Link</a>
    <!-- TODO(df-migration badge.native-interactive-host): The badge is a native button that may submit or reset a form. df-tag-button has no link, form or button variant semantics: keep the host without badge classes (with a df-badge inside if needed), or move the action to a df-tag-button (click) handler. -->
    <button class="badge bg-info" type="submit">Submit</button>
    <!-- TODO(df-migration badge.unsupported-close): The badge contains a button but has no df-closable class. df-tag only supports a label with a direct child close button with a single (click) handler, and df-tag-button cannot be closable. The badge was left unchanged: migrate it manually to df-tag or df-tag-button. -->
    <span class="badge bg-info">
      No closable class
      <button type="button" (click)="remove()">x</button>
    </span>
    <!-- TODO(df-migration badge.interactive-without-role): This badge handles clicks or keys without role="button". Migrate it to df-tag-button if it triggers an action, otherwise to df-badge without handlers. -->
    <span class="badge bg-info" (click)="open()">No role</span>
    <!-- TODO(df-migration badge.dot-tag): Dot badges cannot be interactive or closable. Choose between df-badge with appearance="dot" and df-tag or df-tag-button. -->
    <span class="badge bg-info df-badge-dot df-closable">
      <button type="button" (click)="remove()">x</button>
    </span>
    <!-- TODO(df-migration badge.dot-tag): Dot badges cannot be interactive or closable. Choose between df-badge with appearance="dot" and df-tag or df-tag-button. -->
    <span class="badge bg-info df-badge-dot" role="button" tabindex="0" (click)="open()">Dot button</span>
    <!-- TODO(df-migration badge.unsupported-close): The close button is inside control flow or a nested element, so it cannot always be rendered. df-tag only supports a label with a direct child close button with a single (click) handler, and df-tag-button cannot be closable. The badge was left unchanged: migrate it manually to df-tag or df-tag-button. -->
    <span class="badge bg-success df-closable">
      Madrid
      @if (removable) {
        <button type="button" (click)="remove()">x</button>
      }
    </span>
    <!-- TODO(df-migration badge.unsupported-close): The close button may submit or reset a form. df-tag only supports a label with a direct child close button with a single (click) handler, and df-tag-button cannot be closable. The badge was left unchanged: migrate it manually to df-tag or df-tag-button. -->
    <span class="badge bg-success df-closable">
      Paris
      <button type="submit" (click)="remove()">x</button>
    </span>
    <!-- TODO(df-migration badge.unsupported-color): This badge color is not supported by df-badge, df-tag or df-tag-button. Choose a supported type and migrate manually. -->
    <span class="badge bg-primary">Unsupported color</span>
    <!-- TODO(df-migration badge.unsupported-color): This badge color is not supported by df-badge, df-tag or df-tag-button. Choose a supported type and migrate manually. -->
    <span class="badge df-badge-outline-primary">Unsupported outline</span>
    <!-- TODO(df-migration badge.unsupported-close): The close button contains another badge. df-tag only supports a label with a direct child close button with a single (click) handler, and df-tag-button cannot be closable. The badge was left unchanged: migrate it manually to df-tag or df-tag-button. -->
    <span class="badge bg-success df-closable">Lisbon<button type="button" (click)="remove()">
<!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
<df-badge>1</df-badge></button></span>
    <!-- TODO(df-migration badge.unsupported-close): The close button does not have a single (click) handler, so it cannot be migrated automatically. This does not mean the badge has another action. df-tag only supports a label with a direct child close button with a single (click) handler, and df-tag-button cannot be closable. The badge was left unchanged: migrate it manually to df-tag or df-tag-button. -->
    <div class="badge bg-info df-closable">
      Directive managed
      <button type="button" [dfManageBadgeEventsSelect]="[clear, item]">x</button>
    </div>
    <!-- TODO(df-migration badge.interactive-review): The badge has role="group" or a span[role="button"] but no confirmed primary action next to a close button. role="group" or span[role="button"] does not prove that the badge has a primary action. Check its behavior, including external listeners and directives, then migrate to df-tag, df-tag-button or df-badge. -->
    <div class="badge bg-info df-closable" role="group">
      <span role="button" tabindex="0">ALL</span>
      <button type="button" (click)="remove()">x</button>
    </div>
  `,
  imports: [DfBadge]
})
export class SkippedBadgeComponent {
  removable = true;
  open() {}
  remove() {}
}
