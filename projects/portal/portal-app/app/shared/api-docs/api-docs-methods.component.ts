import { Component, input } from '@angular/core';
import { CodeComponent } from '@design-factory/df-portal-common/components/code';
import { ApiMemberBadges } from './api-docs-member-badges.component';
import { MethodDesc, signature } from './api-docs.model';

@Component({
  selector: 'df-demo-api-methods',
  imports: [CodeComponent, ApiMemberBadges],
  template: `
    <section>
      <h4>Methods</h4>
      <table class="table table-sm table-api">
        <tbody>
          @for (method of methods(); track method) {
            <tr [class.deprecated]="method.deprecated">
              <td class="label-cell">
                <code id="{{ method.name }}">{{ method.name }}</code><br />
                <df-demo-api-member-badges [member]="method" />
              </td>
              <td class="content-cell">
                <p class="signature">
                  <code>{{ methodSignature(method) }}</code>
                  <small class="text-muted" title="Return type">=&gt; {{ method.returnType }}</small>
                </p>
                @if (method.deprecated) {
                  <p>{{ method.deprecated.description }}</p>
                }
                <div class="description" [innerHTML]="method.description"></div>
                @for (example of method.examples; track $index) {
                  <div class="example mt-3">
                    <h6>Example</h6>
                    <df-portal-common-code [code]="example.code" [language]="example.language" />
                  </div>
                }
              </td>
            </tr>
          }
        </tbody>
      </table>
    </section>
  `
})
export class ApiMethods {
  readonly methods = input.required<MethodDesc[]>();

  methodSignature(method: MethodDesc): string {
    return signature(method);
  }
}
