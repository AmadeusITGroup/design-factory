import { DfBadge } from '@design-factory/angular/badge';
import { Component } from '@angular/core';

@Component({
  selector: 'app-dynamic-badge',
  template: `
    <!-- TODO(df-migration badge.dynamic-classes): Legacy badge classes are set dynamically. Migrate to df-badge, df-tag or df-tag-button and bind the type, size and appearance inputs. -->
    <span class="badge" [class.bg-success]="ok">Class binding</span>
    <!-- TODO(df-migration badge.dynamic-classes): Legacy badge classes are set dynamically. Migrate to df-badge, df-tag or df-tag-button and bind the type, size and appearance inputs. -->
    <span class="badge" [ngClass]="{ 'bg-danger': !ok }">ngClass</span>
    <!-- TODO(df-migration badge.dynamic-classes): Legacy badge classes are set dynamically. Migrate to df-badge, df-tag or df-tag-button and bind the type, size and appearance inputs. -->
    <span class="badge" ngClass="bg-success">Static ngClass</span>
    <!-- TODO(df-migration badge.dynamic-classes): Legacy badge classes are set dynamically. Migrate to df-badge, df-tag or df-tag-button and bind the type, size and appearance inputs. -->
    <span class="badge" [class]="classes">Class</span>
    <!-- TODO(df-migration badge.dynamic-classes): Legacy badge classes are set dynamically. Migrate to df-badge, df-tag or df-tag-button and bind the type, size and appearance inputs. -->
    <span class="badge bg-{{ type }}">Interpolated</span>
    <!-- TODO(df-migration badge.review): This badge was migrated automatically. Verify its type, size, appearance and content. -->
    <df-badge [class.custom]="ok">Custom binding only</df-badge>
  `,
  imports: [DfBadge]
})
export class DynamicBadgeComponent {
  ok = true;
  type = 'info';
  classes = 'bg-info';
}
