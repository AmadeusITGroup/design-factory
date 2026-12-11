import { Component, input } from '@angular/core';
import { DfIcon } from '@design-factory/angular/icon';
import { DfBadge } from '@design-factory/angular/badge';
import type { DfBadgeType } from '@design-factory/angular/badge';

@Component({
  selector: 'app-df-badge-basic',
  imports: [DfBadge, DfIcon],
  styleUrls: ['./badge.demo.scss'],
  template: `
    <div class="demo-container" [attr.data-surface]="surface()">
      <section id="df-badge-solid" class="demo-group">
        @for (type of types; track type) {
          <div [id]="'df-badge-solid-' + type" class="demo-cell">
            <df-badge [type]="type" appearance="solid">{{ type }}</df-badge>
          </div>
        }
      </section>

      <section id="df-badge-dot" class="demo-group">
        @for (type of dotTypes; track type) {
          <div [id]="'df-badge-dot-' + type" class="demo-cell">
            <df-badge [type]="type" appearance="dot">{{ type }}</df-badge>
          </div>
        }
      </section>

      <section id="df-badge-icon" class="demo-group">
        <div class="demo-cell">
          <df-badge type="info" appearance="solid">
            <df-icon class="fa-light fa-info-circle" aria-hidden="true" />
            Info
          </df-badge>
        </div>
      </section>
    </div>
  `
})
export class DfBadgeBasic {
  readonly surface = input('visual');
  readonly types: DfBadgeType[] = [
    'success',
    'info',
    'warning',
    'danger',
    'neutral',
    'tip',
    'chromatic1',
    'chromatic2',
    'white'
  ];
  readonly dotTypes: DfBadgeType[] = this.types.filter((type) => type !== 'white');
}
