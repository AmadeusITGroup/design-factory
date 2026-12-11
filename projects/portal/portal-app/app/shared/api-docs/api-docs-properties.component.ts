import { Component, input } from '@angular/core';
import { ApiMemberBadges } from './api-docs-member-badges.component';
import { PropertyDesc } from './api-docs.model';

@Component({
  selector: 'df-demo-api-properties',
  imports: [ApiMemberBadges],
  template: `
    <section>
      <h4>Properties</h4>
      <table class="table table-sm table-api">
        <tbody>
          @for (prop of properties(); track prop) {
            <tr [class.deprecated]="prop.deprecated">
              <td class="label-cell">
                <code id="{{ prop.name }}">{{ prop.name }}</code><br />
                <df-demo-api-member-badges [member]="prop" />
              </td>
              <td class="content-cell">
                @if (prop.deprecated) {
                  <p>{{ prop.deprecated.description }}</p>
                }
                <div class="description" [innerHTML]="prop.description"></div>
                <div class="meta">
                  <div>
                    <i>Type: </i><code>{{ prop.type }}</code>
                  </div>
                  @if (showDefaultValue() && prop.defaultValue) {
                    <div>
                      <i>Default value: </i><code>{{ prop.defaultValue || '-' }}</code>
                    </div>
                  }
                </div>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </section>
  `
})
export class ApiProperties {
  readonly properties = input.required<PropertyDesc[]>();
  readonly showDefaultValue = input<boolean>(true);
}
